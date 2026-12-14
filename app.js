const SAMPLES = [{"path": "samples/mock-appliance-warranty.txt", "title": "Mock Appliance Warranty (Fictional)"}, {"path": "samples/mock-appointment-note.txt", "title": "Mock Appointment Note (Fictional)"}, {"path": "samples/mock-household-budget-note.md", "title": "Mock Household Budget Note (Fictional)"}];
let docs=[], index=null;
async function loadSamples(){ for(const s of SAMPLES){ try{ const t=await (await fetch(s.path)).text(); docs.push({id:s.path,title:s.title,text:t}); }catch(e){} } rebuild(); }
function rebuild(){ index=QACore.buildIndex(docs); }
async function extract(file){ if(file.type==='application/pdf'||file.name.endsWith('.pdf')){ const buf=await file.arrayBuffer(); const pdf=await pdfjsLib.getDocument({data:buf}).promise; let out=''; for(let i=1;i<=pdf.numPages;i++){ const p=await pdf.getPage(i); const c=await p.getTextContent(); out+=c.items.map(x=>x.str).join(' ')+'\n'; } return out; } if(/image/.test(file.type)){ const r=await Tesseract.recognize(file,'eng'); return r.data.text; } return await file.text(); }
async function addFiles(files){ for(const f of files){ const text=await extract(f); docs.push({id:f.name,title:f.name,text}); } rebuild(); alert(docs.length+' documents loaded'); }
document.getElementById('picker').addEventListener('change',e=>addFiles(e.target.files));
const drop=document.getElementById('drop'); drop.addEventListener('dragover',e=>e.preventDefault()); drop.addEventListener('drop',e=>{e.preventDefault(); addFiles(e.dataTransfer.files);});
document.getElementById('ask').addEventListener('click',()=>{ const q=document.getElementById('q').value; const r=QACore.answer(index,q,3); document.getElementById('answer').textContent=r.answer; document.getElementById('sources').textContent=r.results.map((x,i)=>`[${i+1}] ${x.title} (score ${x.score.toFixed(2)})\n${x.text}`).join('\n\n'); });
loadSamples();
