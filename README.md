# PRIVATE-DOCUMENT-QA — Browser-Based Private Document Q&A

Ask questions across your own PDFs, images and text, with nothing leaving your device. Your papers stay on your device.

## Why this foundation stands

Ordered by founder Nick Santiago on December 14, 2026, as one of the practical multimodal builds. It stands beside the other multimodal foundation repositories created that day.

## Upstream credit

This foundation is inspired by **LocalMind (NakliTechie/LocalMind)**, credited by name.
License: MIT. No upstream code was copied, forked, or cloned into this repository. Any future working edition must honour the upstream license and credit the upstream project plainly.

Ours vs upstream: `qa-core.js`, `index.html`, `app.js`, the fictional sample documents, and the test harness in this repository are original work for this edition, written for QUENNE. They are not upstream LocalMind code. This repo shares the identical `qa-core.js` engine with LOCALMIND — one engine, two framings.

## Status

**Working edition — small scale**

What works: a privacy-first, fully client-side document Q&A demo. Load TXT/MD files natively, PDF files via pdf.js, and images via tesseract.js OCR; ask a question and get an extractive answer composed from the retrieved passages, with source citations shown. All sample documents are clearly fictional (a mock appliance warranty, a mock appointment note, a mock household budget note).

How to run: open `index.html` in a browser, or serve this folder (for example `python3 -m http.server`) and open the page. The built-in fictional sample library loads by default when the folder is served.

What was actually tested: the lexical core was tested in Node with `node test/run-tests.mjs` — 6 prepared questions against the fictional sample documents, checking the expected document ranks in the top results and expected keywords appear. Real result: **6/6 passed**.

What needs internet on first load vs fully offline: the lexical engine (`qa-core.js`) works 100% offline with zero downloads — that is the guaranteed path, and it is what the Node test verified. PDF extraction (pdf.js) and image OCR (tesseract.js) are loaded from CDNs, so they need internet on first load. The browser demo, CDN loading, and OCR were not verified in the build VM (CPU-only, no browser test); only the Node-tested lexical core is the verified claim.

## In this repository

- `qa-core.js` — identical pure-JS retrieval core shared with LOCALMIND (chunking, BM25-style scoring, top-k retrieval, extractive answer with citations)
- `index.html` + `app.js` — the privacy-first demo page
- `samples/` — clearly fictional sample documents
- `test/run-tests.mjs` — Node test harness
- `docs/FOUNDATION-NOTES.md` — founding notes
- `docs/WAVE-PLAN.md` — Wave 1 plan and next steps
- `LICENSE-NOTE.md` — license note

---

QUENNE Initiative · SAFEWAY GUARDIAN family · Every invention tells a story.
Every story protects a life.
