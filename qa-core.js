// qa-core.js — pure-JS lexical retrieval core. Works in browser and Node. No dependencies, fully offline.
// BM25-style scoring over text chunks, with extractive answer composition and citations.
(function (global) {
  'use strict';
  const STOP = new Set('a an the is are was were be been being of to in on at for with by from as it its this that these those and or but if then so than too very can could should would may might do does did have has had i you he she we they my your his her our their me him us them what when where who why how which'.split(' '));
  function tokenize(text) {
    return (String(text||'').toLowerCase().match(/[a-z0-9]+/g) || []).filter(t => !STOP.has(t) && t.length > 1);
  }
  function chunkText(text, opts) {
    opts = opts || {}; const size = opts.chunkSize || 600; const overlap = opts.overlap || 100;
    const clean = String(text||'').replace(/\s+/g,' ').trim();
    const chunks = []; if (!clean) return chunks;
    // split into sentences first, pack into chunks
    const sentences = clean.match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) || [clean];
    let cur = '';
    for (const s of sentences) {
      if ((cur + ' ' + s).length > size && cur) { chunks.push(cur.trim()); cur = cur.slice(-overlap) + ' ' + s; }
      else cur += ' ' + s;
    }
    if (cur.trim()) chunks.push(cur.trim());
    return chunks;
  }
  function buildIndex(docs) {
    // docs: [{id, title, text}]
    const chunks = [];
    docs.forEach(doc => {
      chunkText(doc.text).forEach((text, i) => {
        const tokens = tokenize(text);
        chunks.push({ docId: doc.id, title: doc.title, chunkIndex: i, text, tokens, len: tokens.length });
      });
    });
    const df = new Map(); let totalLen = 0;
    chunks.forEach(c => { totalLen += c.len; [...new Set(c.tokens)].forEach(t => df.set(t, (df.get(t)||0)+1)); });
    const avgLen = chunks.length ? totalLen / chunks.length : 1;
    return { chunks, df, avgLen, N: chunks.length };
  }
  function search(index, query, k) {
    k = k || 5; const qTokens = tokenize(query); if (!qTokens.length || !index.chunks.length) return [];
    const k1 = 1.5, b = 0.75;
    const scored = index.chunks.map(c => {
      const tf = new Map(); c.tokens.forEach(t => tf.set(t, (tf.get(t)||0)+1));
      let score = 0;
      for (const t of qTokens) {
        const f = tf.get(t)||0; if (!f) continue;
        const idf = Math.log(1 + (index.N - (index.df.get(t)||0) + 0.5) / ((index.df.get(t)||0) + 0.5));
        score += idf * (f * (k1+1)) / (f + k1 * (1 - b + b * (c.len / (index.avgLen||1))));
      }
      return { docId: c.docId, title: c.title, chunkIndex: c.chunkIndex, text: c.text, score };
    }).filter(r => r.score > 0).sort((a,b)=>b.score-a.score);
    return scored.slice(0, k);
  }
  function answer(index, query, k) {
    const results = search(index, query, k||3);
    if (!results.length) return { answer: 'No matching passage was found in the loaded documents.', citations: [], results: [] };
    const parts = results.map((r,i)=>`[${i+1}] (${r.title}) ${r.text}`);
    return { answer: 'Based on your documents:\n\n' + parts.join('\n\n'), citations: results.map(r=>({title:r.title, docId:r.docId, chunkIndex:r.chunkIndex, score:+r.score.toFixed(3)})), results };
  }
  const api = { tokenize, chunkText, buildIndex, search, answer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.QACore = api;
})(typeof window !== 'undefined' ? window : globalThis);
