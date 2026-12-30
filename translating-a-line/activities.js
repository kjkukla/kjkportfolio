(() => {
'use strict';
const el=id=>document.getElementById(id), list=window.squareChecklist;
const qs=[
 ['Which change in x takes you from −1 to 2?', ['1','3','9'],1,['Subtracting −1 adds 1. Try counting from −1 to 0, then to 2.','Yes. 2 − (−1) = 3.','9 is the change in y. Use the x-column.'],'Read the first two inputs in order. The run is the ending input minus the starting input.'],
 ['What is the slope of g?', ['1/3','9','3'],2,['The rise belongs on top. You divided run by rise.','9 is the rise over three units. How much does y rise in one unit?','Yes. Both 9/3 and 12/4 equal 3.'],'Rise divided by run gives (11 − 2)/(2 − (−1)). Check with the next interval, (23 − 11)/(6 − 2).'],
 ['Which equation fits the table?', ['g(x) = 3x + 5','g(x) = 3x − 1','g(x) = 5x + 3'],0,['Yes. At x = −1 this gives 2, and at x = 6 it gives 23.','−1 is an input. Substitute (−1, 2) into 2 = 3(−1) + b to find b.','The coefficient of x gives the slope. Which number did you calculate?'],'At x = −1 the height is 2. Taking one step right to x = 0 adds 3 to the height. The new height is the y-intercept.'],
 ['Where does g cross the x-axis?', ['(0, 5)','(−5/3, 0)','(5/3, 0)'],1,['This point lies on the y-axis. On the x-axis the height is zero.','Yes. 3(−5/3) + 5 = 0.','At a positive x the height is greater than 5. Subtract 5 from both sides of 0 = 3x + 5.'],'Set the output equal to zero. Subtract 5, then divide by 3. Check the sign against the point (−1, 2).'],
 ['Which point on k comes from (−1, 2)?', ['(−4, 2)','(−1, 5)','(2, 2)'],2,['Subtracting 3 moves the point left. Increase the input by 3.','That moves the point up. A horizontal translation preserves y.','Yes. −1 + 3 = 2 and the height stays 2.'],'Every point (x, y) moves to (x + 3, y). On the graph, follow the point along a horizontal path.'],
 ['Which expression gives the height of k at a new input x?', ['g(x − 3)','g(x + 3)','g(x) + 3'],0,['Yes. The old input is 3 less than the new one. This gives k(x) = 3x − 4.','At x = 2 we need the old height at −1. Does 2 + 3 take you back to −1?','Adding 3 to the output moves the line up. Change the input instead.'],'Trace (2, 2) on k back to (−1, 2) on g. The new input 2 and the old input −1 differ by 3.']
];
let index=0,solved=0;
const area=el('line-practice'),graph=el('line-graph');
function ready(id,flag){el(id).dataset.ready=String(flag); list.update(id)}
function practice(focus=false){
 const [q,options,answer,tips,explain]=qs[index];
 area.innerHTML=`<p class="kicker">Question ${index+1} of 6</p><h3 tabindex="-1">${q}</h3>
 <div class="line-options">${options.map((o,i)=>`<button type="button"><small>${'ABC'[i]}</small> ${o}</button>`).join('')}</div>
 <p class="line-feedback" role="status"></p><details><summary>Show explanation</summary><p>${explain}</p></details>
 <div class="actions"><button class="text-link back-q" type="button" ${index===0?'hidden':''}>← Previous</button>
 <button class="button next-q" type="button" ${solved<=index||index===5?'hidden':''}>Next question →</button></div>`;
 if(focus)area.querySelector('h3').focus();
 const next=area.querySelector('.next-q'),buttons=[...area.querySelectorAll('.line-options button')];
 area.querySelector('.back-q').onclick=()=>{index--;practice(true)};
 next.onclick=()=>{index++;practice(true)};
 buttons.forEach((button,i)=>button.onclick=()=>{
  const good=i===answer,feedback=area.querySelector('.line-feedback');
  buttons.forEach(b=>b.classList.remove('yes','retry'));
  button.classList.add(good?'yes':'retry');
  feedback.textContent=(good?'':'Try again. ')+tips[i];
  if(good){
   solved=Math.max(solved,index+1);
   next.hidden=index===5;
   if(solved===6){ready('practice',true);feedback.textContent+=' All six complete. Mark Step 4 below.'}
  }
 });
}
const x=u=>300+55*u, y=v=>224-16*v;
const line=h=>`M${x(h-5)} ${y(-10)}L${x(h+2)} ${y(11)}`;
const fmt=n=>String(n).replace('-','−');
const thirds=n=>n%3?fmt(n)+'/3':fmt(n/3);
let seen=new Set();
function buildGraph(){
 const grid=[];
 for(let i=-4;i<=4;i++)grid.push(`<path d="M${x(i)} 35V390"/><text x="${x(i)}" y="251">${fmt(i)}</text>`);
 for(let j=-9;j<=9;j+=3)if(j)grid.push(`<path d="M33 ${y(j)}H565"/><text x="279" y="${y(j)+6}">${fmt(j)}</text>`);
 graph.innerHTML=`<div class="plot">
 <div class="line-key"><span>━━ &nbsp; g(x) = 3x + 5</span><span id="k-rule"></span></div>
 <svg viewBox="0 0 600 420" role="img" aria-labelledby="line-desc">
 <title id="line-desc">The original and translated lines</title>
 <defs><clipPath id="line-bounds"><rect x="33" y="35" width="532" height="355"/></clipPath></defs>
 <g fill="#d3e0d8" stroke="#3b5a53" stroke-width="1" text-anchor="middle" font-size="20">${grid.join('')}</g>
 <path stroke="#cfdbd2" stroke-width="2" d="M33 224H568M300 390V30"/>
 <g fill="white" font-family="Georgia,serif" font-style="italic" font-size="24"><text x="575" y="230">x</text><text x="289" y="22">y</text></g>
 <g clip-path="url(#line-bounds)" fill="none" stroke-width="5">
 <path stroke="#d6e9b5" d="${line(0)}"/><path stroke="#ffcf87" stroke-dasharray="14 10" id="moved"/>
 <path id="motion" stroke="#ffcf87" stroke-width="3"/>
 <circle cx="${x(-5/3)}" cy="224" r="10" fill="#d6e9b5"/><circle id="moving-point" cy="224" r="7" fill="#ffcf87" stroke="#142e29" stroke-width="2"/></g></svg></div>
 <label for="shift"><strong>Shift right</strong> &nbsp; <output id="distance" for="shift"></output></label>
 <input type="range" id="shift" min="0" max="4" step="1" value="0">
 <div class="line-options presets">${[0,1,2,3,4].map(v=>`<button type="button" data-h="${v}">${v}</button>`).join('')}</div>
 <div class="line-feedback" role="status" id="readout"></div><p id="trials" class="kicker"></p>`;
 el('shift').oninput=redraw;
 graph.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{el('shift').value=b.dataset.h;redraw()});
 redraw()
}
function redraw(){
 const h=Number(el('shift').value), n=3*h-5, b=-n;
 el('distance').textContent=h+(h===1?' unit':' units');
 el('shift').setAttribute('aria-valuetext',el('distance').textContent+' right');
 el('moved').setAttribute('d',line(h));
 el('moving-point').setAttribute('cx',x(n/3));
 el('motion').setAttribute('d',h?`M${x(-5/3)} 211V190H${x(n/3)}l-11 -6m11 6-11 6M${x(n/3)} 190V211`:'');
 el('k-rule').textContent='┅┅  k(x) = 3x '+(b>0?'+ ':'− ')+Math.abs(b);
 graph.querySelectorAll('[data-h]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.h===h)));
 const txt=`The intercept moves from (−5/3, 0) to (${thirds(n)}, 0).`;
 el('line-desc').textContent=h?txt:'Both lines coincide. The x-intercept is −5/3.';
 el('readout').innerHTML=`<strong>−5/3 + ${h} = ${thirds(n)}</strong><p>${h?txt:'The lines overlap. Both cross at (−5/3, 0).'} ${h===3?'At 3 units, k(x) = 3x − 4. The crossing is between 1 and 2.':h===1?'One unit leaves the crossing to the left of zero.':''}</p>`;
 if(list.active==='graph') seen.add(h);
 const todo=[0,1,3].filter(v=>!seen.has(v));
 el('trials').textContent=todo.length?'Still to test · '+todo.join(', '):'All three shifts checked';
 ready('graph',!todo.length)
}
const exam=[
 ['Which equation fits line p?', ['p(x) = 6x + 2','p(x) = 2x + 6','p(x) = 2x − 6'],1,'The slope is 4/2 and the point (0, 6) fixes the constant.'],
 ['Where does line q cross the x-axis?', ['(1, 0)','(−7, 0)','(0, 1)'],0,'The old intercept is −3. Move it 4 units right, keeping the height at zero.'],
 ['Which rule checks that crossing?', ['q(x) = 2x + 10','q(x) = 2x + 14','q(x) = 2x − 2'],2,'Replace x with x − 4 in p, then distribute the 2.']
];
const ticket=el('ticket-form');
ticket.innerHTML='<form>'+exam.map(([q,choices],i)=>`<fieldset><legend>${i+1}. ${q}</legend>${choices.map((a,j)=>`<label><input required type="radio" name="q${i}" value="${j}">${a}</label>`).join('')}</fieldset>`).join('')+'<button class="button" type="submit">See results</button></form>';
const form=ticket.querySelector('form');
form.onsubmit=e=>{
 e.preventDefault();
 if(!list.canOpen('exit'))return;
 const data=new FormData(form);
 const result=exam.map((q,i)=>Number(data.get('q'+i))===q[2]);
 el('ticket-feedback').innerHTML=`<p><strong>${result.filter(Boolean).length} of 3 correct</strong></p><ol>${exam.map((q,i)=>`<li>${result[i]?'Correct.':'Review. You selected '+q[1][Number(data.get('q'+i))]+'.'} ${q[3]}</li>`).join('')}</ol><button type="button" class="text-link" id="retry-ticket">Revise answers</button>`;
 document.dispatchEvent(new Event('line:submitted'));
 el('retry-ticket').onclick=()=>{ticket.hidden=false;el('ticket-feedback').textContent='';ticket.querySelector('input:checked').focus()};
 el('ticket-feedback').scrollIntoView({block:'start'});
};
function init(){
 index=solved=0;seen.clear();form.reset();el('ticket-feedback').textContent='';
 practice();ready('practice',false);buildGraph();
}
init();
window.addEventListener('hashchange',()=>{if(list.active==='graph')redraw()});
document.addEventListener('square:reset',init);
})();
