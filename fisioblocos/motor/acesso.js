// Fluxo de acesso dos flashcards originais do LAB-RA. Nenhum dado de acesso persiste.
(() => {
  'use strict';
  const config = {
    "ef": {
      "salts": [
        "c14d5ba00d8113682cee47a70bf8275a",
        "fa6efb139d7edc491a2075e5df87490c",
        "d5052f6480447379d5261cc100b89374",
        "63dc851f731f24beed4c9023b5a5fdf8",
        "26f9476c2466764eaa6c64f6eeb99b79"
      ],
      "url": "https://tutor-fisiologia-mcn-d37b5-default-rtdb.firebaseio.com/",
      "semester": "ef2027_1",
      "path": "ef-flashcards/",
      "counts": [
        0,
        75,
        77,
        14,
        28,
        14
      ]
    },
    "fisio": {
      "salts": [
        "939385029f6815062eb45001384a9163",
        "2f98f381fa29f6191427536395bcfcdd",
        "4dc050244a19fb273aa23149173aaf6e",
        "0db39520f8781600164465bcb8b5db49",
        "20bc12cfd7d2ef8edcea9fd65fd986dd"
      ],
      "semester": "fisio2027_1",
      "path": "fisioterapia/flashcards/",
      "counts": [
        0,
        75,
        77,
        28,
        14,
        14
      ]
    }
  };
  const portal = 'https://fisiologia.drmarionascimento.com.br/';
  const units = ['', 'I', 'II', 'III', 'IV', 'V'];
  const utf8 = s => new TextEncoder().encode(s);
  const unhex = s => Uint8Array.from(s.match(/../g), x => parseInt(x,16));
  const hex = b => Array.from(new Uint8Array(b),x => x.toString(16).padStart(2,'0')).join('');

  function readCards(html, unit, expected) {
    const prefix = 'const PACK=';
    const a = html.indexOf(prefix);
    const b = html.indexOf(';const UNITS=', a);
    if (a < 0 || b < 0) throw Error('Formato de flashcards não reconhecido.');
    const pack = JSON.parse(html.slice(a + prefix.length, b));
    const rows = pack.cards?.filter(c => !c.r && c.book?.page);
    if (pack.id !== unit || rows?.length !== expected ||
        !rows.every(c => c.i != null && typeof c.t === 'string' && typeof c.m === 'string')) {
      throw Error('O glossário foi atualizado. Verifique a versão dos flashcards.');
    }
    return rows.map(c => ({id:unit + '.' + c.i, term:c.t, clue:c.m, unit}));
  }

  async function load(course, u, password) {
    if ((course !== 'ef' && course !== 'fisio') || !Number.isInteger(u) || u < 1 || u > 5)
      throw Error('Curso ou unidade indisponível.');
    if (typeof password !== 'string' || !password.trim()) throw Error('Digite a senha dos flashcards.');
    const subtle = globalThis.crypto?.subtle;
    if (!subtle || typeof DecompressionStream === 'undefined') {
      throw Error('O navegador não permite abrir os flashcards aqui. Use um navegador atualizado e um contexto seguro.');
    }
    const conf = config[course];
    const code = 'u' + String(u).padStart(2,'0');
    const aad = conf.semester + '/' + code;
    const wrong = 'Confira o curso e a senha da Unidade ' + units[u] + '.';
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(),35000);
    const opts = {signal:ctrl.signal, mode:'cors', credentials:'omit', redirect:'error',
      referrerPolicy:'no-referrer', cache:'no-store'};
    try {
      const clean = password.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      const digest = await subtle.digest('SHA-256',utf8(clean));
      const params = {name:'PBKDF2', hash:'SHA-256', iterations:600000, salt:unhex(conf.salts[u-1])};
      const raw = await subtle.importKey('raw',digest,'PBKDF2',false,
        [course === 'ef' ? 'deriveBits' : 'deriveKey']);
      let key;
      if (course === 'fisio') {
        key = await subtle.deriveKey(params,raw,{name:'AES-GCM',length:256},false,['decrypt']);
      } else {
        const id = hex(await subtle.deriveBits(params,raw,256));
        const validation = await fetch(conf.url + aad + '_' + id + '.json',opts);
        if ([401,403].includes(validation.status)) throw Error(wrong);
        if (!validation.ok) throw Error('Não foi possível validar o acesso. Tente novamente.');
        const value = await validation.json();
        if (typeof value !== 'string' || !/^[0-9a-f]{64}$/.test(value)) throw Error(wrong);
        key = await subtle.importKey('raw',unhex(value),'AES-GCM',false,['decrypt']);
      }
      const r = await fetch(portal + conf.path + code + '.bin',opts);
      if (!r.ok) throw Error('Os flashcards não estão disponíveis. Tente de novo.');
      const data = new Uint8Array(await r.arrayBuffer());
      const gz = await subtle.decrypt(
        {name:'AES-GCM', iv:data.subarray(0,12), additionalData:utf8(aad)}, key, data.subarray(12)
      );
      const stream = new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'));
      return readCards(await new Response(stream).text(),u,conf.counts[u]);
    } catch (err) {
      if (err.name === 'OperationError') throw Error(wrong);
      if (err.name === 'AbortError' || err instanceof TypeError)
        throw Error('Não foi possível abrir o material. Confira a conexão e tente novamente.');
      if (err.name === 'SyntaxError') throw Error('O glossário da unidade não está disponível.');
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }
  globalThis.FBDeck = Object.freeze({load});
})();
