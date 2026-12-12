// For Firestore/Auth Emulator Suite and a demo-corrida build only.
import assert from 'node:assert/strict';

export async function loginMesa(page, ordinal) {
  assert.ok(['127.0.0.1','localhost'].includes(new URL(page.url()).hostname));
  const email = 'mesa'+ordinal+'@example.test';
  await page.evaluate(async email => {
    if (typeof window.__corridaEmulatorLogin !== 'function') {
      throw Error('Compile a versão demo-corrida com VITE_CORRIDA_EMULATOR=1.');
    }
    await window.__corridaEmulatorLogin(email);
  }, email);
}
