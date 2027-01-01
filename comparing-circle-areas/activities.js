(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["43", "86", "129", "1,849"];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const practice=[
['Which ratio comes first?','To compare the radius of B with the radius of A, which expression should you use?',['3n ÷ (129n)','129n ÷ (3n)','129n − 3n'],1,
['That compares A with B. Which circle is the reference?','B is the quantity being compared. Divide it by A.','Subtraction measures the difference. The question asks how many times as large.'],'Radius of A','3n','Radius of B','129n','129n ÷ (3n)','Divide the larger radius by the smaller one. The result must exceed 1.'],
['What cancels?','Both radii contain the same positive factor. What is the radius ratio after you simplify?',['43n','126','43'],2,
['There is an n in both parts. What is n divided by n?','That is the difference between 129 and 3. Try division.','The common factor n cancels. The radius ratio is 43.'],'Group the factors','(129 ÷ 3) × (n ÷ n)','Since n is positive','n ÷ n = 1','43 × 1 = 43','We can divide by n because it is positive. Any positive value of n gives the same radius ratio.'],
['What if the radius doubles?','A circle with radius 1 has area π. What is the area of a circle with radius 2?',['4π','2π','8π'],0,
['Both radius factors double. Multiply 2 by 2.','You used 2 once. How many times does r appear in π × r × r?','Count the factors. Area uses two copies of the radius.'],'Area of a circle','A = πr²','Use a radius of 2','π × 2 × 2','4π','Squaring the radius gives 2 × 2. The area grows by a factor of 4.'],
['Which expression gives the area of B?','The radius of circle B is 129n. What belongs inside the square?',['π × 129 × n²','π(129n)²','(π × 129n)²'],1,
['This squares only n. Include the 129 as well.','The entire radius goes inside the parentheses.','The factor π appears just once in the area formula.'],'Radius of B','129n','Area formula','A = π × r × r','π(129n)²','Write π × (129n) × (129n). Both 129 and n occur twice.'],
['What is the area ratio?','Cancel the common factor π. Use the radius ratio of 43 to compare the areas.',['43','86','1,849'],2,
['That compares the radii. What does the area formula do to the radius?','You doubled 43. Multiply 43 by itself.','Each radius factor grows by 43, so the area grows by 43².'],'Divide the areas','π(129n)² ÷ [π(3n)²]','Group the radii','[129n ÷ (3n)]²','43² = 1,849','A quotient of squares equals the square of the quotient. That gives 43 × 43.'],
['Does the ratio depend on n?','Change n from 1 to 2. What is the new area ratio?',['1,849','3,698','7,396'],0,
['Each area quadruples. The factors of 4 cancel when you divide.','Both circles change. Check what happens to the denominator.','Only quadrupling the larger area would do this. Both areas quadruple.'],'New radii','6 and 258','Compare lengths','258 ÷ 6 = 43','43 × 43 = 1,849','Multiplying both radii by the same positive number leaves their ratio unchanged. The area ratio stays fixed too.']
];
const exit=[
['Compare the radii','What is the ratio of the larger radius to the smaller radius?',['25','5','12.5'],1,['That is the area ratio. Which positive number squares to 25?','5 × 5 = 25, so the radius ratio is 5.','Taking a square root is different from halving. Find a number that squares to 25.'],'√25 = 5'],
['Find the radius','What is the radius of the large rug?',['10 ft','50 ft','5 ft'],0,['The small radius is 2 feet. Multiply it by 5.','You used the area ratio as a length ratio. Take the square root first.','Five is the multiplier. Apply it to the small radius.'],'5 × 2 ft = 10 ft'],
['Find the area','What is the area of the large rug?',['10π ft²','25π ft²','100π ft²'],2,['Square the full radius before multiplying by π.','You squared the ratio. Find the large radius in feet first.','The large rug covers π × 10² = 100π square feet.'],'π × 10² = 100π ft²']
];
const scenes=[
 {start:0,title:'Which factor compares the areas?',text:'Circle A has a radius of 3<i>n</i> and circle B has a radius of 129<i>n</i>, where <i>n</i> is a positive constant. <strong>The area of circle B is how many times the area of circle A?</strong>',choices,predict:true,
 feedback:['Which two lengths give you 43?','What operation gave you 86?','How does the radius of A enter your calculation?','Can you explain where both factors come from?'],
 explain:'Record your prediction. Compare the radii first, then decide what changes when you compare areas.',
 visual:()=>board('The two circles',row('Radius of A','3n')+row('Radius of B','129n'),'Both radii use the same positive value of n.')},
 ...practice.map(([title,text,choices,correct,feedback,l1,v1,l2,v2,result,explain],i)=>({
  start:20*(i+1),title,text,choices,correct,feedback,explain,
  visual:r=>board('Step '+(i+1)+' of 6',row(l1,v1)+row(l2,v2)+(r?eq('<mark>'+result+'</mark>'):''),r?explain:'Try this step on paper before checking your answer.')
 })),
 {start:190,graph:true,title:'What happens to the area?',text:'Test radius ratios of 2, 3 and 43. Predict each area ratio before you move the slider. The graph zooms out for larger values.'},
 {start:215,title:'Check your prediction',text:'Circle A has a radius of 3<i>n</i> and circle B has a radius of 129<i>n</i>, where <i>n</i> is a positive constant. <strong>The area of circle B is how many times the area of circle A?</strong>',choices,correct:3,
 feedback:['43 is the radius ratio. Square it to compare areas.','86 is twice 43. Square 43 instead.','129 is one coefficient. Divide by 3 and square the result.','Circle B has 1,849 times the area of circle A.'],
 explain:'The radius ratio is 129n ÷ (3n) = 43. Squaring this ratio gives 1,849.',
 visual:r=>board('Check the comparison',row('Radius ratio','43')+row('Area ratio','43 × 43')+(r?eq('<mark>1,849</mark>'):''),'How would you explain your choice to a classmate?')},
 ...exit.map(([title,prompt,choices,correct,feedback,result],i)=>({
  start:240+20*i,title,text:'A large circular rug has 25 times the area of a small circular rug. The small rug has a radius of 2 feet. '+prompt,choices,correct,feedback,explain:feedback[correct],
  visual:r=>board('Two circular rugs',row('Area ratio','25 to 1')+row('Small radius','2 ft')+(r?eq('<mark>'+result+'</mark>'):''),r?feedback[correct]:'Use the area formula to check your work.')
 }))
];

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
   if(done)sessionStorage.setItem('kjkportfolio.circleareas.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.circleareas.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const trials=[2,3,43], fmt=n=>n.toLocaleString('en-US');
function graphInputs(){
 return '<div class="range"><label for="level">Radius ratio <output id="value" for="level"></output></label><input id="level" type="range" min="1" max="43" step="1" value="'+t+'"><div class="presets">'+[1,2,3,10,43].map(n=>'<button type="button" aria-label="Radius ratio '+n+'" data-t="'+n+'">'+n+'</button>').join('')+'</div><p id="trials" role="status"></p></div>';
}
function graphBoard(){
 return '<figure class="board graph"><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(k){
 const limit=k<=5?5:k<=10?10:45;
 const X=v=>102+430*v/limit,Y=v=>333-248*v/(limit*limit);
 let grid='',points='';
 for(let j=0;j<=5;j++){
  const a=j*limit/5,b=j*limit*limit/5,x=X(a),y=Y(b);
  grid+='<path d="M'+x+' 85V333 M102 '+y+'H532" stroke="#577569" stroke-width="1.5" fill="none"/><text x="84" y="'+(y+8)+'" text-anchor="end">'+fmt(b)+'</text><text x="'+x+'" y="366" text-anchor="middle">'+a+'</text>';
 }
 for(let j=0;j<=150;j++){const a=limit*j/150;points+=X(a)+','+Y(a*a)+' ';}
 return '<svg viewBox="0 0 570 429" data-limit="'+limit+'" role="img" aria-label="Radius ratio '+k+' gives an area ratio of '+fmt(k*k)+'." font-family="system-ui,sans-serif" font-size="24" fill="#fcfcf5"><text x="102" y="39">Area ratio</text><text x="317" y="413" text-anchor="middle">Radius ratio</text>'+grid+'<polyline points="'+points+'" stroke="#d6e9b5" stroke-width="6" fill="none"/><path d="M'+X(k)+' 333V'+Y(k*k)+'H102" stroke="#ffcf87" stroke-width="4" fill="none" stroke-dasharray="9 6"/><circle cx="'+X(k)+'" cy="'+Y(k*k)+'" r="10" fill="#ffcf87" stroke="#102e29" stroke-width="2"/></svg><div class="graph-label">Radius ratio '+k+' · Area ratio '+fmt(k*k)+'<strong id="comparison">'+k+' × '+k+' = '+fmt(k*k)+'</strong></div>';
}
function move(v,manual=false){
 t=Math.min(43,Math.max(1,Math.round(v)));
 $('level').value=t;
 $('value').textContent=t;
 $('chart').innerHTML=chart(t);
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.t)===t)));
 if(manual)seen.add(t);
 const todo=trials.filter(n=>!seen.has(n));
 $('trials').textContent=todo.length?'Still to test · '+todo.join(', '):'All three comparisons complete';
 ready('graph',!todo.length);
}
function enableGraph(){
 const plot=$('chart'),level=$('level');
 move(t);
 level.addEventListener('input',()=>{pause();move(level.valueAsNumber,true);});
 let limit=5;
 function apply(e){
   const svg=plot.querySelector('svg'),m=svg.getScreenCTM();
   if(!m)return;
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
   move((p.x-102)*limit/430,true);
 }
 plot.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||!e.target.closest('svg'))return;
   pause();limit=Number(plot.querySelector('svg').dataset.limit);plot.setPointerCapture(e.pointerId);apply(e);
 });
 plot.addEventListener('pointermove',e=>{if(plot.hasPointerCapture(e.pointerId))apply(e);});
}

function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Compare radii','Find the radius','Find the area'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/comparing-circle-areas/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Radius ratio','√25 = 5')+row('Large radius','5 × 2 ft = 10 ft')+eq('<mark>100π ft²</mark>'),'The small rug covers 4π square feet. Dividing 100π by 4π gives the original ratio of 25.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('Area ratio','25 to 1')+row('Small radius','2 ft'),'Show your work on paper. You can revise your answers before you see your results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/comparing-circle-areas/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Move the slider, drag across the graph or select a radius ratio. Test 2, 3 and 43.';
   return;
 }
 $('mode').textContent=playing?'Playing without audio. Choose an answer or move the slider to pause.':elapsed===300?'Review your answers or play the lesson again.':submitted?'Select a question to review the feedback or return to your results.':'Choose an answer for feedback, or select Play lesson for a guided example. Playback pauses at the exit ticket.';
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
function graphAt(time){return time<198?2:time<206?3:43;}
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
 if(b.hasAttribute('data-t')){move(Number(b.dataset.t),true);return;}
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
