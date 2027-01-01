(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["−16", "−14", "11", "19"];
const pairs=choices;
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const practice=[
 ['Read the point','In the point (a, b), which coordinate does a represent?',['y','x','The radius'],1,
 ['The second entry gives the height.','The first entry is the horizontal coordinate.','The radius is a distance from the center.'],'Coordinate order','(x, y)','Given point','(a, b)','x = a','Every point on a vertical line shares the same x-coordinate.'],
 ['Read the signs','Which point is the center of this circle?',['(4, 19)','(−4, −19)','(−4, 19)'],2,
 ['Which number makes x + 4 equal zero?','Which number makes y − 19 equal zero?','Both expressions inside the parentheses equal zero there.'],'Horizontal term','x + 4 = x − (−4)','Vertical term','y − 19','(−4, 19)','The center is the point where both squared terms vanish.'],
 ['Find the radius','The right side of the equation is 121. How far is each point from the center?',['11','121','22'],0,
 ['The positive square root of 121 is 11.','The equation gives the radius squared.','That is the full diameter.'],'Radius squared','r² = 121','Positive square root','r = √121','r = 11','The radius measures the distance from the center to a point on the circle.'],
 ['Find the left edge','Start at x = −4 and move 11 units left. Where do you land?',['−11','−15','7'],1,
 ['That would be 11 left of zero.','Moving left decreases x by 11.','Adding 11 moves you to the right.'],'Start at the center','x = −4','Move left','−4 − 11','x = −15','The leftmost point is (−15, 19).'],
 ['Include both edges','Which interval contains exactly the possible first coordinates?',['−11 ≤ a ≤ 11','−15 < a < 7','−15 ≤ a ≤ 7'],2,
 ['That interval is centered at zero.','The line touches at each endpoint. Count those points too.','Both endpoints and every value between them work.'],'Left edge','−4 − 11 = −15','Right edge','−4 + 11 = 7','−15 ≤ a ≤ 7','Each endpoint gives one point. Every value strictly between them gives two.'],
 ['Check the height','Set a = −14. What does (b − 19)² equal?',['21','−21','100'],0,
 ['The remaining square is positive, so two heights work.','Subtract 100 from 121 in that order.','That is the first square. Subtract it from 121.'],'First square','(−14 + 4)² = 100','Remaining square','(b − 19)² = 121 − 100','(b − 19)² = 21','The heights are 19 + √21 and 19 − √21. Either gives a point.']
];
const transfer='A point (a, b) lies on the circle (x − 6)² + (y + 3)² = 25.';
const exit=[
 ['Read the new circle','What are the center and radius?',['(−6, 3), radius 5','(6, −3), radius 5','(6, −3), radius 25'],1,
 ['Use 6 and −3 to make the terms inside both parentheses zero.','The center is (6, −3) and the radius is √25.','Take the positive square root of 25.'],'(6, −3), r = 5'],
 ['Find the heights','Which interval gives all possible values of b?',['−8 ≤ b ≤ 2','1 ≤ b ≤ 11','−8 < b < 2'],0,
 ['From −3, move down 5 to −8 and up 5 to 2.','You found the interval for a. Start at the second coordinate.','Include the top and bottom points.'],'−8 ≤ b ≤ 2'],
 ['Find both points','Which two points have b = 1 and lie on this circle?',['(1, 3) and (1, 9)','(1, 1) and (11, 1)','(3, 1) and (9, 1)'],2,
 ['A height of 1 goes second.','These first coordinates occur at the height of the center, −3.','At height 1, the second square is 16, so the first must be 9. The first coordinates are 6 ± 3.'],'(3, 1) and (9, 1)']
];
const rawPlot="<svg viewBox=\"0 0 440 158\" role=\"img\" aria-label=\"(x + 4)² + (y − 19)² = 121. The first coordinate of the point is a.\" font-size=\"33\" fill=\"#f9fbf0\" text-anchor=\"middle\" font-family=\"Georgia,serif\"><text x=\"220\" y=\"67\">(x + 4)² + (y − 19)² = 121</text><text x=\"220\" y=\"127\" font-size=\"35\" font-style=\"italic\" fill=\"#ffd18b\">(a, b)</text></svg>";
const promptText="The graph of the given equation is a circle in the <i>xy</i>-plane. The point (<i>a</i>, <i>b</i>) lies on the circle. <strong>Which of the following is a possible value for <i>a</i>?</strong>";
const scenes=[
 {start:0,title:'Which first coordinate works?',text:promptText,choices,predict:true,
 feedback:['Where is the left edge?','How far is this from the center horizontally?','What distance does 11 describe?','Which coordinate of the center is 19?'],
 explain:'Write your prediction and test it after working through the six steps.',
 visual:()=>board('The equation',rawPlot,'Read x first and y second.')},
 ...practice.map(([title,text,choices,correct,feedback,l1,v1,l2,v2,result,explain],i)=>({
  start:[20,40,60,80,100,120][i],title,text,choices,correct,feedback,explain,long:i===1||i===4,
  visual:r=>board('Step '+(i+1)+' of 6',(i<=2?rawPlot:row(l1,v1)+row(l2,v2))+(r?eq('<mark>'+result+'</mark>'):''),r?explain:'Try this step on paper before checking your answer.')
 })),
 {start:190,graph:true,title:'Where does the line meet the circle?',text:'Try −16, −15 and −14 in order. Count the intersections. Then test all four answer choices.'},
 {start:215,title:'Check your prediction',text:promptText,choices,correct:1,
 feedback:['−16 is 12 units left of the center. The radius is 11.','−14 is 10 units left of the center. The line crosses twice.','The radius is 11, but the circle reaches only as far right as 7.','19 is the height of the center. Compare it with the right edge at 7.'],
 explain:'The first coordinate must lie between −15 and 7, including the endpoints. Only −14 fits.',
 visual:r=>board('Check the first coordinate',r?row('Distance from −4','|−14 + 4| = 10')+row('Two heights','b = 19 ± √21'):rawPlot,'Can you justify the choice using just one of the two points?')},
 ...exit.map(([title,prompt,choices,correct,feedback,result],i)=>({
  start:240+20*i,title,text:transfer+' '+prompt,choices,long:i>0,correct,feedback,explain:feedback[correct],
  visual:r=>board('The new circle',row('Equation','(x − 6)² + (y + 3)² = 25')+row('Point','(a, b)')+(r?eq('<mark>'+result+'</mark>'):''),r?feedback[correct]:'Check the new circle before answering.')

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
   if(done)sessionStorage.setItem('kjkportfolio.pointsonacircle.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.pointsonacircle.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const values=[-16,-14,11,19];
let current=-16;
const signed=n=>String(n).replace('-','−');
function graphInputs(){
 return '<div class="range"><label for="level">First coordinate, a <output id="value" for="level"></output></label><input id="level" type="range" min="-19" max="19" step="1" value="'+current+'">'+
 '<div class="samples">'+[-15,-4,7].map(n=>'<button type="button" data-sample="'+n+'">'+signed(n)+'</button>').join('')+'</div>'+
 '<div class="presets">'+choices.map((p,i)=>'<button type="button" data-t="'+i+'"><small>'+'ABCD'[i]+'</small>'+p+'</button>').join('')+'</div><p id="trials" role="status"></p></div>';
}
function graphBoard(){
 return '<figure class="board graph"><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(a){
 const d=Math.abs(a+4),k=121-d*d;
 const count=k<0?0:k===0?1:2;
 const desc=['No intersections','One intersection','Two intersections'][count];
 const X=x=>240+10*x, Y=y=>344-10*y;
 const heights=count===0?[]:count===1?[19]:[19+Math.sqrt(k),19-Math.sqrt(k)];
 let svg=`<svg viewBox="0 0 480 390" role="img" aria-label="Circle centered at (−4, 19) with radius 11. Vertical line x = ${signed(a)}. ${desc}." font-family="Arial,sans-serif" font-size="19" fill="#fbf8ed">`;
 for(let i=-20;i<=20;i+=5){
  svg+=`<path d="M${X(i)} 24V344" stroke="${i?'#36564f':'#a9beb5'}" stroke-width="${i?1.3:2}"/><text x="${X(i)}" y="369" text-anchor="middle">${signed(i)}</text>`;
 }
 for(let i=0;i<=30;i+=5){
  svg+=`<path d="M40 ${Y(i)}H440" stroke="${i?'#36564f':'#a9beb5'}" stroke-width="${i?1.3:2}"/>`;
  if(i)svg+=`<text x="29" y="${Y(i)+6}" text-anchor="end">${i}</text>`;
 }
 svg+=`<g font-family="Georgia,serif" font-size="22" font-style="italic"><text x="452" y="348">x</text><text x="234" y="19">y</text></g>
 <circle cx="200" cy="154" r="110" stroke="#d8eeb8" stroke-width="4" fill="none"/>
 <path d="M${X(a)} 22V344" stroke="#ffce84" stroke-width="3.5" stroke-dasharray="8 5"/>
 <path d="M200 154H${X(a)}" stroke="#ffce84" stroke-width="2"/>
 <circle cx="200" cy="154" r="4.5" fill="white"/>`;
 for(const y of heights)svg+=`<circle class="hit" cx="${X(a)}" cy="${Y(y)}" r="7.5" stroke="#102e29" stroke-width="2.5" fill="#ffcf84"/>`;
 svg+='</svg>';
 const root=Math.sqrt(Math.max(0,k));
 const result=!count?'No real value of b':count===1?'b = 19':Number.isInteger(root)?'b = '+(19-root)+' or '+(19+root):'b = 19 ± √'+k;
 return eq('Center (−4, 19) · Radius 11')+svg+`<div class="graph-label"><strong>x = ${signed(a)} · ${desc}</strong>Horizontal distance from the center · ${d}<br>(b − 19)² = ${signed(k)}<br>${result}</div>`;
}
function move(v,manual=false){
 if(v>=0) $('level').value=values[v];
 current=Number($('level').value);
 t=values.indexOf(current);
 $('level').setAttribute('aria-valuetext',signed(current));
 $('value').textContent=signed(current);
 $('chart').innerHTML=chart(current);
 if(manual&&t>=0)seen.add(t);
 document.querySelectorAll('[data-sample]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.sample)===current)));
 document.querySelectorAll('.presets button').forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',String(i===t));
  btn.querySelector('small').textContent='ABCD'[i]+(seen.has(i)?' ✓':'');
 });
 const left=[0,1,2,3].filter(i=>!seen.has(i)).map(i=>'ABCD'[i]);
 $('trials').textContent=left.length?'Still to test · '+left.join(', '):'All four tested. Which line crossed the circle twice?';
 ready('graph',seen.size===4);
}
function enableGraph(){
 $('level').addEventListener('input',()=>{pause();move(-1,true);});
 document.querySelectorAll('[data-sample]').forEach(btn=>btn.addEventListener('click',()=>{
  pause();$('level').value=btn.dataset.sample;move(-1,true);
 }));
 move(t);
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Center and radius','Possible heights','Both points'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/points-on-a-circle/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Center and radius','(6, −3), r = 5')+row('Possible heights','−8 ≤ b ≤ 2')+eq('<mark>(3, 1) and (9, 1)</mark>'),'At b = 1, each point gives 9 + 16 = 25.');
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
 const choicesHTML=s.graph?graphInputs():'<div class="choices'+(s.long?' long':'')+'" role="group" aria-labelledby="question">'+s.choices.map((c,i)=>'<button type="button" data-a="'+i+'" aria-pressed="'+(a===i)+'" class="'+(a===i?(s.predict||independent?'chosen':i===s.correct?'correct':'retry'):'')+'">'+(s.choices===choices?'<small>'+('ABCD'[i])+'</small>':'')+'<span>'+(s.choices===choices?pairs[i]:c.replace(/</g,'&lt;'))+'</span></button>').join('')+'</div>';
 let message=independent?(a==null?'Choose an answer to continue.':'Answer saved. You can change it before you see your results.'):feedback?s.explain:a!=null?givenFeedback(index,a):'';
 const reminder=index===8&&answers.has(0)?'<p class="recall">You predicted '+choices[answers.get(0)]+'.</p>':'';
 const position=index===0?'Prediction':index<=6?'Practice question '+index+' of 6':index===7?'Interactive graph':index===8?'Check your prediction':'Exit ticket '+(index-8)+' of 3';
 const step=tag(position+' <span>/</span> '+clock(s.start));
 const explainButton=s.graph||independent?'':'<button type="button" class="quiet reveal" data-show aria-expanded="'+feedback+'">'+(feedback?'Hide explanation':'Show explanation')+'</button>';
 const work=independent
   ?board('Exit ticket · '+(index-8)+' of 3',row('The new circle','(x − 6)² + (y + 3)² = 25')+row('The given point','(a, b)'),'Show your work on paper. You can revise your answers before you see your results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/points-on-a-circle/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Move the slider or select an answer choice. Test all four choices before marking this step complete.';
   return;
 }
 $('mode').textContent=playing?'Playing without audio. Choose an answer or move a slider to pause.':elapsed===300?'Review your answers or play the lesson again.':submitted?'Select a question to review the feedback or return to your results.':'Choose an answer for feedback, or select Play lesson for a guided example. Playback pauses at the exit ticket.';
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
 if(index===7){t=graphAt(elapsed);current=values[t];}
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
function graphAt(time){return time<196?0:time<202?1:time<209?2:3;}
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
