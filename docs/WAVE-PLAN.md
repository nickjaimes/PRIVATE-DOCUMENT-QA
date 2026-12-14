# Wave Plan — PRIVATE-DOCUMENT-QA

This repo was Wave 1 of the multimodal foundations program.

Program plan: PROGRAM.md in the founder's workspace; Waves 2–3 cover the other repos in the program.

## Done in Wave 1

- Identical pure-JS lexical retrieval core (`qa-core.js`) shared with LOCALMIND: chunking, BM25-style scoring, top-k retrieval, extractive answers with citations. Works offline, in browser and Node.
- Privacy-first browser demo (`index.html` + `app.js`): file picker and drag-drop for TXT/MD (native), PDF (pdf.js CDN), images (tesseract.js CDN).
- Clearly fictional sample set: mock warranty, mock appointment note, mock household budget note.
- Node test harness: 6/6 passed on the sample questions.

## Next steps for this repo

- Verify the browser demo end-to-end on a phone and an old tablet, including PDF and image loading.
- Add a clear "clear all documents" control and a session-only warning.
- Explore password-protected PDF handling without any server.
