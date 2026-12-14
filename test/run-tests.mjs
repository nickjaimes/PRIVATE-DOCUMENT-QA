import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const QACore = require(path.join(root, 'qa-core.js'));
const files = [['samples/mock-appliance-warranty.txt','Mock Appliance Warranty (Fictional)'],['samples/mock-appointment-note.txt','Mock Appointment Note (Fictional)'],['samples/mock-household-budget-note.md','Mock Household Budget Note (Fictional)']];
const docs = files.map(([f,title])=>({id:f,title,text:fs.readFileSync(path.join(root,f),'utf8')}));
const index = QACore.buildIndex(docs);
const cases = [
 {q:'How long is the refrigerator warranty period?', expect:'Mock Appliance Warranty (Fictional)', kw:['warranty','two years']},
 {q:'Is the compressor covered?', expect:'Mock Appliance Warranty (Fictional)', kw:['compressor']},
 {q:'When is the appointment at Riverside Clinic?', expect:'Mock Appointment Note (Fictional)', kw:['appointment','clinic']},
 {q:'What should I bring to the appointment?', expect:'Mock Appointment Note (Fictional)', kw:['insurance card']},
 {q:'What is the biggest monthly cost in the budget?', expect:'Mock Household Budget Note (Fictional)', kw:['rent']},
 {q:'How can the household reduce the electricity bill?', expect:'Mock Household Budget Note (Fictional)', kw:['electricity','LED']},
];
let pass=0;
for(const c of cases){
  const res = QACore.search(index, c.q, 2);
  const topTitles = res.map(r=>r.title);
  const rankOk = topTitles.includes(c.expect);
  const kwOk = c.kw.every(k=> res.some(r=>r.text.toLowerCase().includes(k.toLowerCase())));
  const ok = rankOk && kwOk;
  if(ok) pass++;
  console.log(`${ok?'PASS':'FAIL'} | ${c.q} | top: ${topTitles.join(' / ')||'none'} | keywords: ${c.kw.join(',')}`);
}
console.log(`RESULT: ${pass}/${cases.length} passed`);
process.exit(pass===cases.length?0:1);
