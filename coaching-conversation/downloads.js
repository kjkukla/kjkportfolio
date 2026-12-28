'use strict';
function saveFile(blob,filename){
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.download=filename;a.href=url;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function downloadReport(){
 if(s.stage!==10)return;
 const lines=['THE COACHING CONVERSATION','Performance report   /   '+s.date,'Cedar Market · AI-generated training prototype · Fictional scenario','',
 'ASSESSMENT','Attempt '+s.attempt+'   ·   '+score()+' out of 5   ·   '+(pass()?'Passed':'Retry recommended'),'Pass mark   ·   4 of 5 correct','',
 'GUIDED PRACTICE','Outcome   ·   '+ending()[0],ending()[1],feedback(),'',
 'Evidence check   ·   '+s.misses+' incorrect selections before identifying the supported claim.',
 'Setting   ·   '+where[s.setting][0],where[s.setting][1],'',
 'Opening   ·   '+opening[s.start][0],opening[s.start][1],opening[s.start][2],'',
 'Response   ·   '+choices6()[s.reply][0],choices6()[s.reply][1],choices6()[s.reply][2],'',
 'COACHING NOTE',...note.map((q,i)=>q.options[s.note[i]]),'',
 'Plan discussed',...plan.map((q,i)=>'• '+q.options[s.plan[i]]),'',
 'INDEPENDENT ASSESSMENT','The night desk received two stock counts after 5 p.m.',''];
 test.forEach((q,i)=>{
  const ok=q.best===s.answers[i];
  lines.push((i+1)+'. '+q.skill+'   ·   '+(ok?'Correct':'Review'),q.q,'Your choice   ·   '+q.options[s.answers[i]]);
  if(!ok)lines.push('Better choice   ·   '+q.options[q.best]);
  lines.push(q.why,'')
 });
 lines.push('Reflection','What would you say differently in your next conversation?','','Kevin J. Kukla, PhD · Instructional design portfolio');
 saveFile(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}),'Coaching-performance-report.txt')
}
// A one-page PDF with a high-resolution image keeps the certificate offline and supports names in the browser’s fonts.
function pdfForCanvas(canvas){
 const img=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]),v=>v.charCodeAt(0));
 const items=[],offsets=[0],enc=new TextEncoder();let size=0;
 function put(v){const b=typeof v==='string'?enc.encode(v):v;items.push(b);size+=b.length}
 function start(n){offsets[n]=size;put(n+' 0 obj\n')}
 put('%PDF-1.4\n');
 start(1);put('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
 start(2);put('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
 start(3);put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
 start(4);put(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`);
 put(img);put('\nendstream\nendobj\n');
 const cmd='q 792 0 0 612 0 0 cm /Im0 Do Q\n';
 start(5);put(`<< /Length ${cmd.length} >>\nstream\n${cmd}endstream\nendobj\n`);
 start(6);put('<< /Title (The Coaching Conversation - Prototype completion) /Author (AI-generated portfolio prototype) >>\nendobj\n');
 const x=size;put('xref\n0 7\n0000000000 65535 f \n');
 offsets.slice(1).forEach(v=>put(String(v).padStart(10,'0')+' 00000 n \n'));
 put(`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${x}\n%%EOF\n`);
 return new Blob(items,{type:'application/pdf'})
}
async function certificate(){
 const who=$('#name').value.trim().replace(/\s+/g,' ');
 if(!who){$('#err').textContent='Enter a name for the certificate.';$('#name').focus();return}
 $('#err').textContent='';
 const when=s.date,mark=score();
 await document.fonts.ready;
 const cv=document.createElement('canvas');cv.width=2376;cv.height=1836;
 const ctx=cv.getContext('2d');ctx.scale(3,3);ctx.textAlign='center';
 const ink='#112e2a',bg='#fafaf6',rust='#934219',sage='#d6e9b5';
 ctx.fillStyle=bg;ctx.fillRect(0,0,792,612);ctx.fillStyle=ink;ctx.fillRect(0,0,792,100);
 ctx.strokeStyle='#96aa89';ctx.lineWidth=1;ctx.strokeRect(21,21,750,570);
 function line(v,y,font,color=ink){ctx.fillStyle=color;ctx.font=font;ctx.fillText(v,396,y,660)}
 ctx.fillStyle=sage;ctx.beginPath();ctx.arc(396,62,23,0,Math.PI*2);ctx.fill();
 line('K',73,'italic 32px Display, serif');
 line('S U P E R V I S O R    T R A I N I N G',151,'bold 11px DM, sans-serif',rust);
 line('Certificate of completion',215,'56px Display, serif');
 line('Awarded to',259,'15px DM, sans-serif');
 line(who,318,'italic 46px Display, serif',rust);
 ctx.strokeStyle='#9caf9f';ctx.beginPath();ctx.moveTo(138,338);ctx.lineTo(654,338);ctx.stroke();
 line('for completing the branching simulation',373,'16px DM, sans-serif');
 line('The Coaching Conversation',419,'36px Display, serif');
 line('Independent assessment   ·   '+mark+' of 5 correct   ·   '+when,470,'bold 15px DM, sans-serif');
 line('Kevin J. Kukla, PhD    /    Instructional Design',531,'bold 13px DM, sans-serif');
 line('AI-generated prototype   ·   Self-directed practice',553,'12px DM, sans-serif');
 saveFile(pdfForCanvas(cv),'Coaching-certificate.pdf');
 $('#status').textContent='Certificate created.'
}
