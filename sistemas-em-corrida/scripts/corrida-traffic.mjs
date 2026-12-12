import { performance } from "node:perf_hooks";

// Samples browser transport only. Firestore billing comes from backend metrics.
export async function attachTraffic(page, label) {
  const client = await page.context().newCDPSession(page);
  const active = new Map();
  const totals = new Map();
  let phase = "entrada";
  function bucket(kind) {
    const name = phase + ":" + kind;
    if (!totals.has(name)) totals.set(name, { requests: 0, bytes: 0, errors: 0, startedAt: performance.now() });
    return totals.get(name);
  }
  function family(value) {
    const url = new URL(value);
    if (/firestore\.googleapis\.com$/.test(url.hostname) || /google\.firestore\.v1\.Firestore/.test(url.pathname) ||
      /^\/v1\/projects\/[^/]+\/databases\/[^/]+\/documents/.test(url.pathname)) return "firestore";
    if (/identitytoolkit\.googleapis\.com$|securetoken\.googleapis\.com$/.test(url.hostname) ||
      /identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com/.test(url.pathname)) return "auth";
    return null;
  }
  client.on("Network.requestWillBeSent", ({ requestId, request }) => {
    const kind = family(request.url);
    if (kind) {
      active.set(requestId, kind);
      bucket(kind).requests++;
    }
  });
  client.on("Network.responseReceived", ({ requestId, response }) => {
    const kind = active.get(requestId);
    if (kind && response.status >= 400) bucket(kind).errors++;
  });
  client.on("Network.dataReceived", ({ requestId, encodedDataLength }) => {
    const kind = active.get(requestId);
    if (kind) bucket(kind).bytes += encodedDataLength;
  });
  client.on("Network.loadingFinished", ({ requestId }) => active.delete(requestId));
  client.on("Network.loadingFailed", ({ requestId, canceled }) => {
    const kind = active.get(requestId);
    if (kind && !canceled) bucket(kind).errors++;
    active.delete(requestId);
  });
  await client.send("Network.enable");
  return {
    phase(value) { phase = value; },
    stats() {
      return {
        label,
        phases: Object.fromEntries([...totals].map(([k, { requests, bytes, errors }]) => [k, { requests, bytes, errors }])),
      };
    },
  };
}
