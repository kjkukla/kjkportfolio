// Create the student's PDF entirely on the device. No name or answer is sent
// to the site, placed in a URL, or added to the saved checklist.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const list = window.squareChecklist;
  const form = byId('sq-report-form');
  const name = byId('sq-name');
  const status = byId('sq-report-status');
  const formatDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
    year:'numeric', month:'long', day:'numeric'
  });
  function displayDate() {
    const record = list.report;
    const label = byId('sq-completed-on');
    if (!record) { label.textContent = ''; return; }
    label.textContent = record.date ? 'Completed ' + formatDate(record.date) :
      'Your earlier checklist has no date. Confirm your completion today when you download the report.';
  }
  displayDate();
  document.addEventListener('square:progress', displayDate);
  name.addEventListener('input', () => { name.setCustomValidity(''); status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const student = name.value.trim().replace(/\s+/gu,' ');
    if (!student) {
      name.setCustomValidity('Enter your name to download your report.');
      name.reportValidity();
      return;
    }
    if (!list.report) return;
    if (!list.report.date) {
      if (!window.confirm('Confirm that you completed all nine activities. The report will use today’s date.')) return;
      list.confirmDate();
    }
    try {
      const pdf = buildPDF(student, list.report);
      const url = URL.createObjectURL(pdf);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Interpreting-Exponential-Functions-Completion-Report.pdf';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = 'Save the PDF and submit it to your instructor. If it opens in a new tab, use Share or Save.';
    } catch {
      status.textContent = 'The PDF could not be created. Try again in a browser with downloads enabled.';
    }
  });

  // One US Letter page. Draw text and vector marks directly so the report
  // stays sharp when printed. Hex strings keep user text out of PDF syntax.
  function buildPDF(student, record) {
    const ink = '.07 .18 .16', muted = '.27 .35 .31', green = '.14 .34 .25';
    const mint = '.84 .92 .72', pale = '.93 .95 .90', rule = '.81 .85 .80';
    const ops = [];
    const hex = (str, width) => str.split('').map(c => c.charCodeAt(0).toString(16).padStart(width,'0')).join('');
    const unicode = 'FEFF' + hex(student,4);
    const rect = (x,y,w,h,c) => ops.push(c+' rg '+x+' '+(792-y-h)+' '+w+' '+h+' re f');
    const line = (y) => rect(44,y,524,.7,rule);
    function text(x,y,str,size=12,font='F1',color=ink) {
      ops.push('BT /'+font+' '+size+' Tf '+color+' rg '+x+' '+(792-y)+' Td <'+hex(str,2)+'> Tj ET');
    }
    rect(0,0,612,120,ink);
    text(44,38,'HIGH SCHOOL ALGEBRA     /     COMPLETION REPORT',10,'F2',mint);
    text(43,89,'Interpreting Exponential Functions',25,'F3','1 1 1');
    rect(469,48,99,36,mint);
    text(484,70,'9 of 9 complete',10,'F2',ink);
    text(44,157,'STUDENT NAME',9,'F2',muted);
    text(395,157,'COMPLETION DATE',9,'F2',muted);
    text(395,184,formatDate(record.date),14,'F2');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.font = 'bold 16px Arial, sans-serif';
    const size = Math.min(16, 322 * 16 / Math.max(1, ctx.measureText(student).width));
    let image = '';
    if (/^[\x20-\x7E\xC0-\xFF]+$/.test(student) && size >= 10) {
      text(44,184,student,size.toFixed(2),'F2');
    } else {
      // Draw names outside WinAnsi using the browser's Unicode fonts. Retain
      // the original text for PDF readers and document properties.
      canvas.width=1320; canvas.height=176;
      ctx.fillStyle='#fff'; ctx.fillRect(0,0,1320,176);
      ctx.fillStyle='#122e29'; ctx.font='bold 60px sans-serif';
      ctx.textAlign='left'; ctx.textBaseline='middle';
      let rows=[student];
      if (ctx.measureText(student).width > 1840) {
        const chars = Array.from(student);
        const mid = Math.ceil(chars.length/2);
        const space = chars.findIndex((c,i) => c === ' ' && i >= mid*.7 && i <= mid*1.3);
        const at = space >= 0 ? space : mid;
        rows=[chars.slice(0,at).join(''), chars.slice(at).join('').trim()];
        ctx.font='bold 46px sans-serif';
      }
      rows.forEach((row,i) => ctx.fillText(row,0,rows.length===1 ? 88 : 52+i*70,1316));
      image=atob(canvas.toDataURL('image/jpeg',.98).split(',')[1]);
      ops.push('/Span << /ActualText <'+unicode+'> >> BDC q 330 0 0 44 44 587 cm /Student Do Q EMC');
    }
    line(217);
    text(44,252,'Lesson checklist',23,'F3');
    text(44,279,'STEP',9,'F2',muted);
    text(101,279,'ACTIVITY',9,'F2',muted);
    text(466,279,'STATUS',9,'F2',muted);
    line(290);
    record.activities.forEach((title,i) => {
      const y=290+42*i;
      if (i%2===0) rect(44,y,524,42,pale);
      text(54,y+25,String(i+1).padStart(2,'0'),11,'F2',muted);
      text(101,y+25,title,12,'F1');
      const base=792-y-21;
      ops.push(green+' RG 1.6 w 1 J 1 j 465 '+base+' m 469 '+(base-4)+' l 476 '+(base+5)+' l S');
      text(484,y+25,'Complete',11,'F2',green);
    });
    line(668);
    text(44,699,"This report records the student's checkmarks. It contains no answers or scores.",10,'F1',muted);
    line(731);
    text(44,754,'Kevin J. Kukla, PhD',10,'F2',ink);
    text(503,754,'Page 1 of 1',10,'F1',muted);
    const content = ops.join('\n');
    const font = family => '<< /Type /Font /Subtype /Type1 /BaseFont /'+family+' /Encoding /WinAnsiEncoding >>';
    const stream = (data,params='') => '<< '+params+' /Length '+data.length+' >>\nstream\n'+data+'\nendstream';
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R /Lang (en-US) >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> '+
        (image ? '/XObject << /Student 9 0 R >> ' : '')+'>> /Contents 7 0 R >>',
      font('Helvetica'), font('Helvetica-Bold'), font('Times-Roman'), stream(content),
      '<< /Title (Interpreting Exponential Functions - Completion Report) /Author <'+unicode+'> >>'
    ];
    if (image) objects.push(stream(image,'/Type /XObject /Subtype /Image /Width 1320 /Height 176 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode'));
    let pdf='%PDF-1.7\n%\xE2\xE3\xCF\xD3\n';
    const offsets=[];
    objects.forEach((object,i) => {
      offsets.push(pdf.length);
      pdf+=(i+1)+' 0 obj\n'+object+'\nendobj\n';
    });
    const start=pdf.length;
    pdf+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
    offsets.forEach(offset=>{pdf+=String(offset).padStart(10,'0')+' 00000 n \n';});
    pdf+='trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R /Info 8 0 R >>\nstartxref\n'+start+'\n%%EOF\n';
    return new Blob([Uint8Array.from(pdf,c=>c.charCodeAt(0))],{type:'application/pdf'});
  }
})();
