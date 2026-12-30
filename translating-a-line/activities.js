(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const frac = (a,b=3) => '<span class="frac"><span>'+a+'</span><span class="sr-only"> divided by </span><span>'+b+'</span></span>';

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const qs=[
 ['How much does x change from −1 to 2?', ['1','3','9'],1,['Subtracting −1 adds 1. Try counting from −1 to 0, then to 2.','Yes. 2 − (−1) = 3.','9 is the change in y. Use the x-column.'],'Read the first two inputs in order. The run is the ending input minus the starting input.'],
 ['What is the slope of g?', ['1/3','9','3'],2,['The rise belongs on top. You divided run by rise.','9 is the rise over three units. How much does y rise in one unit?','Yes. Both 9/3 and 12/4 equal 3.'],'Rise divided by run gives (11 − 2)/(2 − (−1)). Check with the next interval, (23 − 11)/(6 − 2).'],
 ['Which equation fits line g?', ['g(x) = 3x + 5','g(x) = 3x − 1','g(x) = 5x + 3'],0,['Yes. At x = −1 this gives 2, and at x = 6 it gives 23.','−1 is an input. Substitute (−1, 2) into 2 = 3(−1) + b to find b.','The coefficient of x gives the slope. Which number did you calculate?'],'At x = −1 the height is 2. Taking one step right to x = 0 adds 3 to the height. The new height is the y-intercept.'],
 ['Where does g cross the x-axis?', ['(0, 5)','(−5/3, 0)','(5/3, 0)'],1,['This point lies on the y-axis. On the x-axis the height is zero.','Yes. 3(−5/3) + 5 = 0.','At a positive x the height is greater than 5. Subtract 5 from both sides of 0 = 3x + 5.'],'Set the output equal to zero. Subtract 5, then divide by 3. Check the sign against the point (−1, 2).'],
 ['Which point on k comes from (−1, 2)?', ['(−4, 2)','(−1, 5)','(2, 2)'],2,['Subtracting 3 moves the point left. Increase the input by 3.','That moves the point up. A horizontal translation preserves y.','Yes. −1 + 3 = 2 and the height stays 2.'],'Every point (x, y) moves to (x + 3, y). On the graph, follow the point along a horizontal path.'],
 ['Which expression gives the height of k at a new input x?', ['g(x − 3)','g(x + 3)','g(x) + 3'],0,['Yes. The old input is 3 less than the new one. This gives k(x) = 3x − 4.','At x = 2 we need the old height at −1. Does 2 + 3 take you back to −1?','Adding 3 to the output moves the line up. Change the input instead.'],'Trace (2, 2) on k back to (−1, 2) on g. The new input 2 and the old input −1 differ by 3.']
];
const choices=['left of zero','at zero','right of zero'];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const points=(pairs=[[-1,2],[2,11],[6,23]])=>'<table class="points"><thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead><tbody>'+pairs.map(([x,y])=>'<tr><td>'+String(x).replace('-','−')+'</td><td>'+y+'</td></tr>').join('')+'</tbody></table>';
const visuals=[
 r=>board('Points on g',points(),r?'Move from −1 to 0, then from 0 to 2. The total change in x is 3.':'Compare the first two x-values.'),
 r=>board('Slope of g',row('First interval',frac('11 − 2','2 − (−1)'))+row('Second interval',frac('23 − 11','6 − 2'))+(r?eq('<mark>9/3 = 12/4 = 3</mark>'):''),'Does each interval give the same rise per unit of run?'),
 r=>board('Find the starting height',row('Use (−1, 2)','2 = 3(−1) + b')+row('Add 3 to both sides',r?'<mark>b = 5</mark>':'2 + 3 = b'),'Check your equation at (6, 23).'),
 r=>board('Zero height',eq('0 = 3x + 5')+eq('−5 = 3x')+(r?eq('<mark>x = −5/3</mark>'):''),'The x-intercept has the form (x, 0).'),
 r=>board('Move one point',row('On g','(−1, 2)')+row('On k',r?'<mark>(2, 2)</mark>':'(−1 + 3, 2)'),'Moving right keeps the height fixed.'),
 r=>board('Trace the point back',row('On k','(2, 2)')+row('On g','(−1, 2)')+(r?eq('<mark>k(x) = g(x − 3)</mark>'):''),'Which operation takes 2 back to −1?')
];
const scenes=[
 {start:0,title:'Where will the line cross?',text:'Line <i>k</i> is line <i>g</i> moved 3 units to the right. Predict where <i>k</i> will cross the <i>x</i>-axis.',choices,predict:true,long:true,
 feedback:['How far left of zero would the original crossing have to be?','Where would the original crossing have to be for this to happen?','How can you tell whether 3 units is enough to pass zero?'],
 explain:'Find where the height of g is zero. Then follow that point three units right.',visual:()=>board('Line g',points(),'Keep your prediction in mind as you work.')},
 ...qs.map(([title,options,correct,feedback,explain],i)=>({
  start:[20,45,75,105,135,165][i],title,choices:options,correct,feedback,explain,long:i===2,
  text:['Read the first two rows of the table. How far do you move to the right?', 'Use (−1, 2) and (2, 11). Check the result with (2, 11) and (6, 23).','Use the slope you found and the point (−1, 2). Check your answer with (6, 23).','Start with <i>g</i>(<i>x</i>) = 3<i>x</i> + 5. Which coordinate is zero on the <i>x</i>-axis?','Translate line <i>g</i> three units right to obtain <i>k</i>.','If the new input is 2, the old input was −1. Which rule always takes you back to the old input?'][i],
  visual:visuals[i]})),
 {start:195,title:'When does the crossing pass zero?',graph:true,text:'Compare shifts of <strong>0, 1 and 3 units</strong>. Is one unit enough? The dashed line becomes <i>k</i> when the shift is 3.',explain:'The x-coordinate increases by the shift. The height stays zero.'},
 {start:220,title:'Return to the question',text:'After a shift of 3 units to the right, what is the <i>x</i>-intercept of <i>k</i>? Compare your result with your prediction.',choices:['−14/3','−5/3','4/3','5/3'],correct:2,
 feedback:['You moved 3 units left. Add 3 to −5/3.','That is the original crossing. Shift it right by 3.','Yes. The point (4/3, 0) lies on k.','Check the numerator. Count the nine thirds added to −5 thirds.'],
 explain:'−5/3 + 3 = (−5 + 9)/3 = 4/3. Check that 3(4/3) − 4 = 0.',
 visual:r=>board('Two ways to check',row('Move the original crossing','−5/3 + 9/3')+row('Set the new height to zero','0 = 3x − 4')+(r?eq('<mark>x = 4/3</mark>'):''),'Both methods should give the same x-coordinate.')},
 {start:240,title:'Which equation fits line p?',text:'Use two points to find the slope. Check your equation with the third point.',choices:['p(x) = 6x + 2','p(x) = 2x + 6','p(x) = 2x − 6'],long:true,correct:1,
 feedback:['The starting height is 6. Find the rise for each unit of run.','Correct. A rise of 4 over a run of 2 gives a slope of 2.','Check the sign of the height at x = 0.'],explain:'From (0, 6) to (2, 10) the slope is 4/2 = 2. The y-intercept is 6.',
 visual:()=>board('Exit ticket · 1 of 3',eq('p(x) = 2x + 6'), 'Check the last row. 2(5) + 6 = 16.')},
 {start:260,title:'Where does q cross the x-axis?',text:'Find the crossing on line <i>p</i>. Then move it 4 units right to get the crossing on line <i>q</i>.',choices:['(1, 0)','(−7, 0)','(0, 1)'],correct:0,
 feedback:['Correct. Add 4 to the original crossing at −3.','Subtracting 4 moves the point left. Which direction did the question specify?','On the x-axis the second coordinate is zero.'],explain:'Set 2x + 6 = 0. The original crossing is −3, so the new crossing is −3 + 4 = 1.',
 visual:()=>board('Exit ticket · 2 of 3',eq('0 = 2x + 6')+eq('−3 + 4 = 1'),'The point moves from (−3, 0) to (1, 0).')},
 {start:280,title:'Which rule checks the crossing?',text:'Write the equation of <i>q</i>. Check that it gives a height of zero at the crossing you found.',choices:['q(x) = 2x + 10','q(x) = 2x + 14','q(x) = 2x − 2'],long:true,correct:2,
 feedback:['Increasing the height by 4 moves the line up.','Using x + 4 inside p shifts the line left.','Correct. The check gives q(1) = 2 − 2 = 0.'],explain:'Trace each input back 4 units. Distribute the 2 across both terms in 2(x − 4).',
 visual:()=>board('Exit ticket · 3 of 3',eq('q(x) = 2(x − 4) + 6')+eq('q(x) = 2x − 2'),'At x = 1, the height is zero.')}
];

const fmt=n=>String(n).replace('-','−');
const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n)%60).padStart(2,'0');
const answers=new Map(), first=new Map();
const exitSteps=[9,10,11];
let submitted=false;
// Share completion only. Keep individual answers on the current page.
function setTicketSubmitted(done){
 submitted=done;
 checklist.confirmTicket(done || checklist.ticketComplete);
 const worked=$('ticket-worked');
 worked.hidden=!done;
 if(!done)worked.open=false;
 try{
   if(done)sessionStorage.setItem('kjkportfolio.translate.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.translate.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const thirds=n=>n%3?fmt(n)+'/3':fmt(n/3);
const x=u=>300+55*u, y=v=>224-16*v;
const path=h=>`M${x(h-5)} ${y(-10)}L${x(h+2)} ${y(11)}`;
function chart(h){
 const n=3*h-5, v=thirds(n);
 let grid='';
 for(let i=-4;i<=4;i++)grid+=`<path d="M${x(i)} 35V390"/><text x="${x(i)}" y="251">${fmt(i)}</text>`;
 for(let j=-9;j<=9;j+=3)if(j)grid+=`<path d="M33 ${y(j)}H565"/><text x="277" y="${y(j)+6}">${fmt(j)}</text>`;
 const desc=h?'The crossing moves from (−5/3, 0) to ('+v+', 0).':'The lines overlap at a shift of zero. Both cross at (−5/3, 0).';
 const arrow=h?`<path stroke="#ffcf87" stroke-width="3" d="M${x(-5/3)} 211V190H${x(n/3)}l-11 -6m11 6-11 6M${x(n/3)} 190V211"/>`:'';
 return `<svg viewBox="0 0 600 420" role="img" aria-label="${desc}">
 <defs><clipPath id="bounds"><rect x="33" y="35" width="532" height="355"/></clipPath></defs>
 <g fill="#e2ebe2" stroke="#3b5a53" stroke-width="1" text-anchor="middle" font-size="21">${grid}</g>
 <path stroke="#cfdbd2" stroke-width="2" d="M33 224H568M300 390V30"/>
 <g fill="white" font-family="Georgia,serif" font-style="italic" font-size="24"><text x="575" y="230">x</text><text x="289" y="22">y</text></g>
 <g clip-path="url(#bounds)" fill="none" stroke-width="5">
 <path stroke="#d6e9b5" d="${path(0)}"/><path stroke="#ffcf87" stroke-dasharray="14 10" id="moved" d="${path(h)}"/>
 ${arrow}
 <circle cx="${x(-5/3)}" cy="224" r="10" fill="#d6e9b5"/><circle id="moving-point" cx="${x(n/3)}" cy="224" r="7" fill="#ffcf87" stroke="#142e29" stroke-width="2"/></g></svg>
 <p class="graph-label"><strong>−5/3 + ${h} = ${v}</strong> ${desc} ${h===3?'This is line k.':h===1?'The crossing is still left of zero.':''}</p>`;
}
function graphBoard(){
 return '<figure class="board graph"><div class="legend"><span>g(x) = 3x + 5</span><span id="k-rule"></span></div><div id="chart" aria-live="polite"></div></figure>';
}
function graphInputs(){
 return '<div class="range"><label for="level">Shift right <output id="value" for="level"></output></label><input id="level" type="range" min="0" max="4" step="1" value="'+t+'"><div class="presets">'+[0,1,2,3,4].map(n=>'<button type="button" data-t="'+n+'">'+n+'</button>').join('')+'</div><p id="trials"></p></div>';
}
function move(v){
 t=v;
 $('level').value=t;
 $('value').textContent=t+(t===1?' unit':' units');
 $('level').setAttribute('aria-valuetext',$('value').textContent+' right');
 const b=5-3*t;
 $('k-rule').textContent=(t===3?'k(x)':'y')+' = 3x '+(b<0?'− ':'+ ')+Math.abs(b);
 $('chart').innerHTML=chart(t);
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.t)===t)));
 seen.add(t);
 const todo=[0,1,3].filter(v=>!seen.has(v));
 $('trials').textContent=todo.length?'Still to test · '+todo.join(', '):'All three shifts checked';
 ready('graph',!todo.length);
}
function enableGraph(){
 const plot=$('chart'),level=$('level');
 move(t);
 level.addEventListener('input',()=>{pause();move(level.valueAsNumber);});
 // A tap places the crossing. A drag moves the line from the point held.
 let offset=0;
 function position(e){
   const svg=plot.querySelector('svg'),screen=svg.getScreenCTM();
   if(!screen)return null;
   return new DOMPoint(e.clientX,e.clientY).matrixTransform(screen.inverse());
 }
 function apply(u){
   const v=Math.max(0,Math.min(4,Math.round((u-offset-x(-5/3))/55)));
   if(v!==t)move(v);
 }
 plot.addEventListener('pointerdown',e=>{
   if(!e.isPrimary || e.button!==0 || !e.target.closest('svg'))return;
   const p=position(e);
   if(!p)return;
   pause();
   plot.setPointerCapture(e.pointerId);
   const hit=Math.abs(p.x-(x(t-5/3)+(224-p.y)*55/48))<22;
   offset=hit?p.x-x(t-5/3):0;
   apply(p.x);
 });
 plot.addEventListener('pointermove',e=>{
   if(!plot.hasPointerCapture(e.pointerId))return;
   const p=position(e);if(p)apply(p.x);
 });
}

function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Find the rule for p','Move the crossing','Verify the rule for q'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/translating-a-line/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',eq('p(x) = 2x + 6')+eq('−3 + 4 = <mark>1</mark>')+eq('q(x) = 2x − 2'),'Line p crosses at (−3, 0). Moving right 4 units gives (1, 0). Check by substituting 1 into q. The result is zero.');
}
function givenFeedback(i,a){
 const s=scenes[i];
 if (s.predict) return '<strong>Your prediction is '+choices[a]+'.</strong> '+s.feedback[a];
 return '<strong>'+(a===s.correct?'Correct. ':'Try again. ')+'</strong>'+s.feedback[a].replace(/^(Exactly|Correct|Yes|Right)\. /,'');
}
function show(feedback=false){
 const s=scenes[index], done=!s, a=answers.get(index);
 shown=feedback;
 $('sq-interactive-position').textContent=index<7?'Step 4 of 9 · Interactive practice':index<9?'Step 5 of 9 · Interactive graph':'Step 6 of 9 · Exit ticket';
 $('prev').disabled=index===0;
 $('next').hidden=done;
 $('resource-link').hidden=!done;
 $('next').disabled=takingTicket() && a==null;
 $('next').textContent=index===11?'See results →':index===8?'Start exit ticket →':index===6?'Explore the graph →':index===0?'Explore →':'Next →';
 if(done){$('stage').innerHTML=summary();return;}
 const independent=takingTicket();
 if(independent)feedback=false;
 const choicesHTML=s.graph?graphInputs():'<div class="choices'+(s.long?' long':'')+'" role="group" aria-labelledby="question">'+s.choices.map((c,i)=>'<button type="button" data-a="'+i+'" aria-pressed="'+(a===i)+'" class="'+(a===i?(s.predict||independent?'chosen':i===s.correct?'correct':'retry'):'')+'">'+(s.choices===choices?'<small>'+('ABCD'[i])+'</small>':'')+'<span>'+c.replace(/</g,'&lt;')+'</span></button>').join('')+'</div>';
 let message=independent?(a==null?'Choose an answer to continue.':'Answer saved. You can change it before you see your results.'):feedback?s.explain:a!=null?givenFeedback(index,a):'';
 const reminder=index===8&&answers.has(0)?'<p class="recall">You predicted '+choices[answers.get(0)]+'.</p>':'';
 const position=index===0?'Prediction':index<=6?'Practice question '+index+' of 6':index===7?'Interactive graph':index===8?'Check your prediction':'Exit ticket '+(index-8)+' of 3';
 const step=tag(position+' <span>/</span> '+clock(s.start));
 const explainButton=s.graph||independent?'':'<button type="button" class="quiet reveal" data-show aria-expanded="'+feedback+'">'+(feedback?'Hide explanation':'Show explanation')+'</button>';
 const work=independent
   ?board('Exit ticket · '+(index-8)+' of 3',points([[0,6],[2,10],[5,16]]),'Line p moves four units right to become line q. Show your work on paper.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/translating-a-line/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Drag the dashed line left or right, tap the x-axis, or use the slider to move the crossing.';
   return;
 }
 $('mode').textContent=playing?'Playing without audio. Choose an answer or move the line to pause.':elapsed===300?'Review your answers or play the lesson again.':submitted?'Select a question to review the feedback or return to your results.':'Choose an answer for feedback, or select Play lesson for a guided example. Playback pauses at the exit ticket.';
}
function setClock(){
 $('progress').value=Math.floor(elapsed);
 $('progress').setAttribute('aria-valuetext',clock(elapsed)+' of 5:00');
 $('time').textContent=clock(elapsed)+' / 5:00';
}
function pause(){
 if(playing){clearInterval(anim);playing=false;label();}
}
// Each checklist activity may include several screens. Ask once when leaving
// the activity, never between its questions or on initial entry from a link.
const activityOf=i=>i<7?'practice':i<9?'graph':'exit';
const activityHash=()=>index<7?'#practice':index<9?'#graph':'#exit-ticket';
function seek(value,focus=false,check=false){
 // Scrubbing and autoplay cannot skip an unanswered exit question.
 if(!submitted && value>=ticketStart){
   const missing=exitSteps.find(i=>!answers.has(i));
   if(missing!==undefined)value=Math.min(value,scenes[missing].start);
   else if(value>=300)value=scenes[11].start;
 }
 value=Math.max(0,Math.min(300,value));
 const destination=value>=300?scenes.length:scenes.findLastIndex(s=>s.start<=value);
 const resume=playing;
 const activity=activityOf(destination);
 if(!checklist.canOpen(activity) && !check){
   pause();
   setClock();
   checklist.open();
   return;
 }
 if(check && !checklist.canOpen(activity) && index>=1 && index<=6 && solved.size<6){
   pause();
   const missing=[1,2,3,4,5,6].find(n=>!solved.has(n));
   jump(missing,true,false);
   const hint=$('stage').querySelector('.feedback');
   hint.textContent='Finish this question before moving to the graph. '+hint.textContent;
   return;
 }
 if(check && checklist.ask(activityOf(index),activity,()=>{
   seek(value,focus);
   history.replaceState(null,'',activityHash());
   if(resume && value<300)play();
 })){
   setClock();
   return;
 }
 elapsed=value;
 setClock();
 index=destination;
 if(index===7)t=graphAt(elapsed);
 // The nine lesson activities are separate from the twelve screens in this exercise.
 checklist.select(activity);
 if((check || focus) && location.hash!==activityHash()) history.replaceState(null,'',activityHash());
 if(check || focus || elapsed>0)window.squareChecklist?.visit(activityOf(index));
 show(revealAt(index,elapsed));
 label();
 if(focus){
   $('stage').querySelector('h2').focus({preventScroll:true});
   $('lesson').scrollIntoView({block:'start'});
 }
}
function revealAt(i,time){
 return i<scenes.length&&time>=scenes[i].start+((scenes[i+1]?.start||300)-scenes[i].start)*0.54;
}
function graphAt(time){return time<202?0:time<210?1:3;}
function tick(){
 const sec=Math.min(300,(performance.now()-at)/1000);
 if(!submitted && sec>=ticketStart){pause();seek(ticketStart,false,true);return;}
 if(sec===300){pause();seek(300,false,true);return;}
 if(sec>=(scenes[index+1]?.start||300)){seek(sec,false,true);return;}
 elapsed=sec;setClock();
 if(!shown&&revealAt(index,elapsed)&&index!==7)show(true);
 if(index===7&&t!==graphAt(elapsed))move(graphAt(elapsed));
}
function play(){
 if(takingTicket())return;
 if(playing){pause();return;}
 if(elapsed===300)restart();
 if($('lesson').getBoundingClientRect().top > innerHeight * .5) $('lesson').scrollIntoView({block:'start'});
 else if($('stage').getBoundingClientRect().bottom > innerHeight) $('watch').scrollIntoView({block:'start'});
 playing=true;label();at=performance.now()-1000*elapsed;
 anim=setInterval(tick,200);
}
function jump(i,focus=true,check=true){pause();seek(scenes[i]?.start??300,focus,check);}
function restart(){pause();setTicketSubmitted(false);first.clear();answers.clear();solved.clear();seen.clear();ready('practice',false);ready('graph',false);t=0;seek(0,true);}
$('stage').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-review')){jump(Number(b.dataset.review));return;}
 pause();
 if(b.hasAttribute('data-t')){move(Number(b.dataset.t));return;}
 if(b.hasAttribute('data-show')){
   show(!shown);
   const target=$('stage').querySelector('[data-show]');
   target.focus({preventScroll:true});
   target.scrollIntoView({block:'nearest'});
   return;
 }
 if(!b.hasAttribute('data-a'))return;
 const a=Number(b.dataset.a);
 answers.set(index,a);if(!first.has(index))first.set(index,a);
 if(index>=1 && index<=6){
   if(a===scenes[index].correct) solved.add(index);
   else solved.delete(index);
   ready('practice',solved.size===6);
 }
 show(false);
 const chosen=$('stage').querySelector('[data-a="'+a+'"]');
 chosen.focus({preventScroll:true});
 const panel=$('stage').querySelector('.feedback');
 if(panel.getBoundingClientRect().bottom>innerHeight)panel.scrollIntoView({block:'nearest'});
});
$('prev').onclick=()=>{if(index>0)jump(index-1);};
$('next').onclick=()=>{
 if(takingTicket() && !answers.has(index))return;
 if(index===11 && !submitted){
   const missing=exitSteps.find(i=>!answers.has(i));
   if(missing!==undefined){jump(missing);return;}
   setTicketSubmitted(true);
 }
 jump(index+1);
};
$('reset').onclick=()=>{restart();$('lesson').scrollIntoView({block:'start'});};
$('play').onclick=play;
$('progress').addEventListener('input',e=>{
 pause();
 const preview=clock(Number(e.target.value));
 $('time').textContent=preview+' / 5:00';
 $('progress').setAttribute('aria-valuetext',preview+' of 5:00');
});
$('progress').addEventListener('change',e=>seek(Number(e.target.value),false,true));
$('interactive').addEventListener('click',()=>window.squareChecklist?.visit(activityOf(index)));
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});

$('print').onclick=()=>{pause();window.print();};
let original=[];
window.addEventListener('beforeprint',()=>{original=[...document.querySelectorAll('details:not([open]):not([hidden])')];original.forEach(d=>d.open=true);});
window.addEventListener('afterprint',()=>original.forEach(d=>d.open=false));
function openSection(){
 if(!checklist.canOpen('practice'))return;
 pause();
 const notes=['#review','#worked','#ticket-worked'].includes(location.hash);
 $('review').hidden=!notes;
 $('interactive').hidden=notes;
 $('activity-checklist').hidden=notes;
 $('watch').hidden=notes;
 $('sq-notes').textContent=notes?'Back to activity':'Study notes';
 $('sq-notes').href=notes?activityHash():'#review';
 if(notes){
   if(location.hash==='#worked')$('worked').open=true;
   if(location.hash==='#ticket-worked'&&!$('ticket-worked').hidden)$('ticket-worked').open=true;
   $('notes-title').tabIndex=-1;
   $('notes-title').focus({preventScroll:true});
   window.scrollTo(0,0);
   return;
 }
 const part=location.hash;
 if(part==='#checklist')return checklist.open();
 if((part==='#lesson'||part==='#top')&&$('stage').childElementCount)return;
 if(part===activityHash() && $('stage').childElementCount){
   $('lesson').focus({preventScroll:true});
   window.scrollTo(0,0);
   return;
 }
 jump(part==='#graph'?graphIndex:part==='#exit-ticket'?firstExitIndex:1,false,false);
 window.scrollTo(0,0);
}
// Using the same checklist link again should return to the start of that activity.
document.addEventListener('click',e=>{
 const link=e.target.closest('.sq-list a[href^="#"], .sq-continue[href^="#"]');
 if(!link||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 if(location.hash!==link.hash)history.pushState(null,'',link.hash);
 openSection();
});
document.addEventListener('square:overview',pause);
document.addEventListener('square:prompt',pause);
document.addEventListener('square:progress',()=>{
 if(!checklist.canOpen('practice')){
   pause();
   $('interactive').hidden=true;
   $('review').hidden=true;
   $('watch').hidden=true;
   $('activity-checklist').hidden=true;
   return;
 }
 if(!checklist.canOpen(activityOf(index))) jump(1,true,false);
});
document.addEventListener('square:reset',()=>setTicketSubmitted(false));
window.addEventListener('hashchange',openSection);
$('print').hidden=false;
openSection();
})();
