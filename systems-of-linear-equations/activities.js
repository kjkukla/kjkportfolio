(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=['3 min','5 min','7.5 min','15 min'];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const scenes=[
 {start:0,title:'When will the volumes match?',text:'Tank A starts with 12 L and gains 4 L each minute. Tank B starts with 42 L and loses 2 L each minute. Choose a time.',choices,predict:true,
 feedback:['Check the two volumes at 3 minutes.','What volume would each tank hold then?','Would that work if tank B stayed at 42 liters?','What happens to tank A in 15 minutes?'],
 explain:'Both pumps start together. Use the same elapsed time when you compare the volumes.',
 visual:()=>board('The two tanks',row('Tank A · filling','12 L &nbsp; +4 L/min')+row('Tank B · draining','42 L &nbsp; −2 L/min'),'Write down one reason for your prediction.')},
 {start:20,title:'What does the point mean?',text:'The horizontal axis shows time in minutes. The vertical axis shows volume in liters. What does (0, 12) tell us about tank A?',choices:['It starts empty.','It starts with 12 liters.','It gains 12 liters per minute.'],correct:1,long:true,
 feedback:['The first number tells you the time. Read the second number for volume.','Yes. At zero minutes, tank A already holds 12 liters.','The second coordinate measures liters. The slope tells us how many liters change each minute.'],
 explain:'At the instant the pumps start, t = 0. The point (0, 12) gives tank A’s starting volume.',
 visual:r=>board('The axes',row('Time, volume','(t, V)')+row('Tank A','(0, 12)')+(r?eq('<mark>V = 12 L</mark>'):''),'Read the horizontal coordinate first.')},
 {start:45,title:'Which equation fits tank A?',text:'Tank A starts with 12 liters and gains 4 liters each minute. Let <i>t</i> be minutes and <i>V</i> be liters.',choices:['V = 4 + 12t','V = 12 − 4t','V = 12 + 4t'],correct:2,long:true,
 feedback:['Try t = 0. That equation starts with 4 liters.','A negative slope would drain the tank. Tank A fills.','Yes. Start at 12 and add 4 liters for every minute.'],
 explain:'At t = 0, the volume is 12 liters. At t = 1, it is 16 liters. The change of 4 liters per minute is the slope.',
 visual:r=>board('Filling',row('Starting volume','12 L')+row('Gain over t minutes','4t L')+(r?eq('<mark>V = 12 + 4t</mark>'):''),'Which quantity gets multiplied by time?')},
 {start:75,title:'Which equation fits tank B?',text:'Tank B starts with 42 liters. The pump removes 2 liters per minute. Check the volume at one minute.',choices:['V = 42 − 2t','V = 42 + 2t','V = 2 − 42t'],correct:0,long:true,
 feedback:['Yes. After one minute, the volume drops to 40 liters.','This gives 44 liters after one minute. The tank is draining.','This starts at 2 liters. Try t = 0 to check the starting volume.'],
 explain:'The starting volume is 42 liters. A rate of −2 L/min means the volume drops by 2 liters each minute.',
 visual:r=>board('Draining',row('Starting volume','42 L')+row('After one minute','42 − 2 = 40 L')+(r?eq('<mark>V = 42 − 2t</mark>'):''),'The sign of the slope tells you which way the volume changes.')},
 {start:105,title:'What should be equal?',text:'Tank A contains 12 + 4<i>t</i> liters. Tank B contains 42 − 2<i>t</i> liters. Which equation identifies the instant they hold the same amount?',choices:['4t = 2t','12 + 4t = 42 − 2t','12 + 4t = 42'],correct:1,long:true,
 feedback:['This compares how much water has moved. Include both starting volumes.','Yes. Both expressions give the same volume at the same time.','That would keep B at its starting volume. Include the water that drains out.'],
 explain:'The solution must give the same value of V for the same t. Substitute the expression from A for V in the equation for B.',
 visual:r=>board('One shared volume',row('Tank A','V = 12 + 4t')+row('Tank B','V = 42 − 2t')+(r?eq('<mark>12 + 4t = 42 − 2t</mark>'):''),'Use the same clock for both tanks.')},
 {start:135,title:'How many minutes pass?',text:'Solve 12 + 4<i>t</i> = 42 − 2<i>t</i>. Add 2<i>t</i> to both sides and subtract 12 from both sides.',choices:['15 min','7.5 min','5 min'],correct:2,
 feedback:['The 2t on the right is negative. Add 2t to both sides. What is 4t + 2t?','You used only the filling rate. Tank B also loses 2 liters each minute.','Yes. The gap closes by 6 liters each minute, so 30 ÷ 6 = 5.'],
 explain:'Adding 2t to both sides gives 12 + 6t = 42. Subtract 12 to get 6t = 30. Divide both sides by 6.',
 visual:r=>board('Solve for time',row('Collect the terms','12 + 6t = 42')+row('Subtract 12','6t = 30')+(r?eq('<mark>t = 5 min</mark>'):''),'The initial difference is 30 liters.')},
 {start:165,title:'Which point fits both lines?',text:'Use 5 minutes in both original equations. Write the solution in the order (time, volume).',choices:['(5, 32)','(32, 5)','(5, 30)'],correct:0,
 feedback:['Yes. Both tanks hold 32 liters after 5 minutes.','Read the horizontal coordinate first. Which number is the time?','30 liters is the initial difference. Substitute 5 into either volume equation.'],
 explain:'Tank A has 12 + 20 = 32 liters. Tank B has 42 − 10 = 32 liters. The shared point is (5, 32).',
 visual:r=>board('Check the solution',row('Tank A','12 + 4(5)')+row('Tank B','42 − 2(5)')+(r?eq('<mark>(5, 32)</mark>'):''),'One ordered pair must satisfy both equations.')},
 {start:195,title:'Which tank holds more?',graph:true,text:'Compare the volumes at <strong>3, 5 and 7 minutes</strong>. Predict which tank holds more at each time. What happens when the two markers meet?',explain:'At 5 minutes both tanks hold 32 liters. Tank B holds more before then and tank A holds more afterward.'},
 {start:220,title:'Return to the question',text:'When do the tanks first hold the same volume? Compare your answer with the prediction on your paper.',choices,correct:1,
 feedback:['At 3 minutes, A holds 24 liters and B holds 36. The lines have yet to meet.','Yes. Both tanks hold 32 liters after 5 minutes.','At that time A reaches 42 liters, but B has already dropped to 27 liters.','This uses a 2-liter gap change. The two changes together close the gap by 6 liters per minute.'],
 explain:'The 30-liter gap closes by 6 liters each minute. The time is 5 minutes, and the common volume is 32 liters.',
 visual:r=>board('Two ways to check',row('Use the gap','30 ÷ (4 + 2)')+row('Use the equations','12 + 4t = 42 − 2t')+(r?eq('<mark>5 minutes</mark>'):''),'Which coordinate of the intersection answers the question?')},
 {start:240,title:'Which system fits the robots?',text:'Two robots start at the same time and move right on a straight track. R starts at 4 m and travels at 5 m/s. S starts at 22 m and travels at 2 m/s. Let <i>x</i> be position in meters and <i>t</i> be time in seconds.',choices:['x = 4 + 5t &nbsp; and &nbsp; x = 22 − 2t','x = 4 + 5t &nbsp; and &nbsp; x = 22 + 2t','x = 5 + 4t &nbsp; and &nbsp; x = 2 + 22t'],correct:1,long:true,
 feedback:['Both robots move right. The position of S also increases.','Yes. Both slopes are positive and each constant is a starting position.','Try t = 0. This puts R at 5 meters and S at 2 meters.'],
 explain:'Robot R starts at 4 and adds 5 meters each second. S starts at 22 and adds 2 meters each second.',
 visual:()=>board('Exit ticket · 1 of 3',row('Robot R','x = 4 + 5t')+row('Robot S','x = 22 + 2t'),'Both positions increase.')},
 {start:260,title:'When does R catch S?',text:'Find the time when the two robots are at the same position. Show your equation on paper.',choices:['6 s','9 s','3.6 s'],correct:0,
 feedback:['Yes. R gains 3 meters on S each second and closes 18 meters in 6 seconds.','This uses the speed of S alone. Find how quickly the gap closes.','S keeps moving while R travels. Find the difference in their speeds.'],
 explain:'Set 4 + 5t equal to 22 + 2t. Subtract 2t and 4 from both sides. Divide 3t = 18 by 3.',
 visual:()=>board('Exit ticket · 2 of 3',eq('4 + 5t = 22 + 2t')+eq('3t = 18')+eq('<mark>t = 6 s</mark>'),'R gains 3 meters on S each second.')},
 {start:280,title:'Where do the robots meet?',text:'Find the position on the track where R catches S. Use both equations to check that the positions match.',choices:['30 m','12 m','34 m'],correct:2,
 feedback:['R traveled 30 meters. Add its starting position of 4 meters.','S traveled 12 meters from the 22-meter mark. Add its starting position.','Yes. At 6 seconds both robots reach the 34-meter mark.'],
 explain:'The robots travel different distances. From R we get 4 + 5(6) = 34. From S we get 22 + 2(6) = 34.',
 visual:()=>board('Exit ticket · 3 of 3',eq('4 + 5(6) = 34')+eq('22 + 2(6) = 34')+eq('<mark>(6, 34)</mark>'),'The coordinates are seconds and meters.')}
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
   if(done)sessionStorage.setItem('kjkportfolio.systems.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.systems.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const x=i=>64+50*i, y=v=>322-4.6*v;
function chart(n){
 const a=12+4*n,b=42-2*n;
 const comparison=a===b?'The lines meet at (5, 32).':(a>b?'Tank A':'Tank B')+' holds '+Math.abs(a-b)+' L more.';
 let grid='';
 for(let i=0;i<=10;i++)grid+=`<path d="M${x(i)} 46V322"/><text x="${x(i)}" y="350">${i}</text>`;
 for(let j=0;j<=60;j+=10)grid+=`<path d="M64 ${y(j)}H564"/><text x="33" y="${y(j)+7}">${j}</text>`;
 const desc=`At ${n} ${n===1?'minute':'minutes'}, tank A holds ${a} liters and tank B holds ${b} liters. ${comparison}`;
 return `<svg viewBox="0 0 600 402" role="img" aria-label="${desc}">
 <g stroke="#49635b" fill="#ecf6ef" text-anchor="middle" font-size="23" font-family="Arial,sans-serif">${grid}
 <text x="314" y="389">Time (min)</text><text x="117" y="27">Volume (L)</text></g>
 <path d="M64 46V322H564" stroke="#adbfaf" stroke-width="2" fill="none"/>
 <path d="M64 ${y(12)}L564 ${y(52)}" fill="none" stroke="#d6e9b5" stroke-width="5"/>
 <path d="M64 ${y(42)}L564 ${y(22)}" fill="none" stroke="#ffcf87" stroke-width="5" stroke-dasharray="13 8"/>
 <path d="M${x(n)} 46V322M64 ${y(a)}H${x(n)}M64 ${y(b)}H${x(n)}" stroke="#ebf6eb" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/>
 <circle id="moving-point" cx="${x(n)}" cy="${y(a)}" r="10" fill="#d6e9b5" stroke="#112e2a" stroke-width="2"/>
 <rect id="tank-b-marker" x="${x(n)-7}" y="${y(b)-7}" width="14" height="14" fill="#ffcf87" stroke="#112e2a" stroke-width="2"/>
 ${a===b?`<circle cx="314" cy="${y(32)}" r="15" fill="none" stroke="#fff" stroke-width="3"/><text x="314" y="124" font-family="Georgia,serif" font-size="30" text-anchor="middle" fill="#fff">(5, 32)</text>`:''}
 </svg><div class="graph-label">${n} min · Tank A holds ${a} L. Tank B holds ${b} L.<strong id="comparison">${comparison}</strong></div>`;
}
function graphBoard(){
 return '<figure class="board graph"><div class="legend"><span>A = 12 + 4t</span><span>B = 42 − 2t</span></div><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function graphInputs(){
 return '<div class="range"><label for="level">Elapsed time <output id="value" for="level"></output></label><input id="level" type="range" min="0" max="10" step="1" value="'+t+'"><div class="presets">'+[0,3,5,7,10].map(n=>'<button type="button" aria-label="'+n+' minutes" data-t="'+n+'">'+n+'</button>').join('')+'</div><p id="trials"></p></div>';
}
function move(v){
 t=Math.max(0,Math.min(10,Math.round(v)));
 $('level').value=t;
 $('value').textContent=t+(t===1?' minute':' minutes');
 $('level').setAttribute('aria-valuetext',$('value').textContent);
 $('chart').innerHTML=chart(t);
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.t)===t)));
 seen.add(t);
 const todo=[3,5,7].filter(v=>!seen.has(v));
 $('trials').textContent=todo.length?'Still to test · '+todo.join(', ')+' min':'All three comparisons complete';
 ready('graph',!todo.length);
}

function enableGraph(){
 const plot=$('chart'),level=$('level');
 move(t);
 level.addEventListener('input',()=>{pause();move(level.valueAsNumber);});
 function apply(e){
   const svg=plot.querySelector('svg'),m=svg.getScreenCTM();
   if(!m)return;
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
   const minute=Math.min(10,Math.max(0,Math.round((p.x-64)/50)));
   if(minute!==t)move(minute);
 }
 plot.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||!e.target.closest('svg'))return;
   pause();plot.setPointerCapture(e.pointerId);apply(e);
 });
 plot.addEventListener('pointermove',e=>{if(plot.hasPointerCapture(e.pointerId))apply(e);});
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Write the system','Find the time','Check the position'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/systems-of-linear-equations/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Equal positions','4 + 5t = 22 + 2t')+row('Solve for time','3t = 18')+eq('<mark>(6, 34)</mark>'),'After 6 seconds, both robots reach the 34-meter mark. R has traveled 30 meters and S has traveled 12 meters.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('R · starts at 4 m','5 m/s →')+row('S · starts at 22 m','2 m/s →'),'The robots start at the same time. Both move right. Show your work on paper.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/systems-of-linear-equations/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Drag the vertical line or choose a time with the slider or numbered buttons. Read both volumes at that time.';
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
function graphAt(time){return time<198?0:time<205?3:time<212?5:7;}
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
