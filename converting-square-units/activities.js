(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["404", "7,674", "710,459", "13,505,536"];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
function tiles(full){
 let grid='';
 for(let i=0;i<9;i++){
  const x=68+58*(i%3), y=37+58*Math.floor(i/3),lit=i<3||full;
  grid+='<rect x="'+x+'" y="'+y+'" width="58" height="58" fill="'+(lit?'#d6e9b5':'#34584a')+'" stroke="#102e29" stroke-width="2"/>';
  if(lit)grid+='<text x="'+(x+29)+'" y="'+(y+36)+'" fill="#102e29">'+(i+1)+'</text>';
 }
 return '<svg class="tile-set" viewBox="0 0 300 230" text-anchor="middle" role="img" aria-label="Three rows of three yard squares. '+(full?'All nine are shaded.':'The first row is shaded.')+'" font-size="21" fill="#ffd085"><text x="155" y="24">3 yd</text><text x="34" y="132">3 yd</text>'+grid+'</svg>';
}
const scenes=[
 {start:0,title:'How large is the town?',text:'A certain town has an area of 4.36 square miles. <strong>What is the area, in square yards, of this town?</strong> (1 mile = 1,760 yards)',choices,long:true,predict:true,
 feedback:['Should a smaller unit give a larger or smaller count?','Which edges have you converted?','What would one square mile alone contain?','Can you sketch what each factor counts?'],
 explain:'Sketch a square mile. Label the top and left edges in yards. Save your prediction for the graph.',
 visual:()=>board('The town',row('Area','4.36 mi²')+row('Length conversion','1 mi = 1,760 yd'),'What would a square yard look like on your sketch?')},
 {start:20,title:'What is a square mile?',text:'Which dimensions describe a square that covers one square mile?',choices:['1 mi × 1 yd','1 mi × 1 mi','1 yd × 1 yd'],correct:1,
 feedback:['Both sides need to be a mile long.','The length and width are each one mile.','This covers one square yard. Check the unit in the question.'],
 explain:'The area of a square is side length times side length. Each of the two factors here is one mile.',
 visual:r=>board('Draw a square',row('Across','1 mile')+row('Down','1 mile')+(r?eq('<mark>1 mi × 1 mi = 1 mi²</mark>'):''),'Trace the top edge, then shade the region inside.')},
 {start:40,title:'How many tiles fit?',text:'A smaller square is 3 yards across and 3 yards down. How many tiles measuring 1 yard by 1 yard cover it?',choices:['3','6','9'],correct:2,
 feedback:['You covered the first row. How many rows are there?','Adding the lengths of two edges gives a length. Count three rows of tiles.','Three rows of three tiles cover the square.'],
 explain:'The first 3 counts tiles across. The second 3 counts rows. Multiply to get 9 square yards.',
 visual:r=>board('Count the rows',tiles(r),r?'Three rows of three make nine.':'The first row takes three tiles. How many more rows will fit?')},
 {start:60,title:'What goes on the other edge?',text:'Return to the square mile. Its top edge is 1,760 yards long. How many one-yard rows fit from top to bottom?',choices:['1,760','1','3,520'],correct:0,
 feedback:['The second edge is also one mile long.','One mile contains many one-yard rows.','Two edges together measure 3,520 yards. We need only the height.'],
 explain:'One mile along the left edge converts to 1,760 yards. Each row is one yard deep, so 1,760 rows fit.',
 visual:r=>board('Convert both sides',row('Across','1 mile = 1,760 yd')+row('Down',r?'1 mile = 1,760 yd':'1 mile = ? yd'),'The square keeps the same size when you change the unit.')},
 {start:80,title:'What covers one square mile?',text:'Which expression counts all the square yards in one square mile?',choices:['1,760 + 1,760','1,760 × 1,760','1,760 ÷ 1,760'],long:true,correct:1,
 feedback:['Addition measures the combined length of two edges. Count tiles in every row.','There are 1,760 tiles in each of 1,760 rows.','This ratio compares the two lengths. Each row contributes another 1,760 tiles.'],
 explain:'One square mile contains 1,760 × 1,760 = 3,097,600 square yards.',
 visual:r=>board('Cover the square',row('Tiles across','1,760')+row('Rows down','1,760')+(r?eq('<mark>3,097,600 yd²</mark>'):''),'Both dimensions contribute to the area.')},
 {start:100,title:'Which number gets squared?',text:'The town covers 4.36 square miles. Which calculation gives its area in square yards?',choices:['4.36 × 1,760','4.36² × 1,760²','4.36 × 1,760²'],long:true,correct:2,
 feedback:['One mile factor is still unconverted.','The 4.36 already measures area. What does squaring it assume?','Each square mile holds 1,760² square yards.'],
 explain:'Multiply the number of square miles by the number of square yards per square mile. The town can have any shape.',
 visual:r=>board('Scale the area',row('Town','4.36 mi²')+row('One square mile','3,097,600 yd²')+(r?eq('<mark>13,505,536 yd²</mark>'):''),'The number of square miles is already given.')},
 {start:120,title:'Which estimate makes sense?',text:'The town covers between 4 and 5 square miles. About how many square yards should the answer contain?',choices:['13.5 million','3.1 million','7.7 thousand'],long:true,correct:0,
 feedback:['That falls between the two bounds.','This is close to the area of one square mile.','Check how many square yards fit in just one square mile.'],
 explain:'Four square miles contain 12,390,400 square yards. Five contain 15,488,000. Only 13.5 million falls in that interval.',
 visual:r=>board('Find two bounds',row('4 square miles','12,390,400 yd²')+row('5 square miles','15,488,000 yd²')+(r?eq('<mark>≈ 13.5 million yd²</mark>'):''),'Use the bounds to check the size of your answer.')},
 {start:190,title:'What does the last 0.36 add?',graph:true,text:'Test <strong>1, 4 and 4.36 square miles</strong>. The vertical axis shows millions of square yards. Subtract the value at 4 from the value at 4.36. Why is the graph straight even though we squared 1,760?',explain:'Every extra square mile adds the same number of square yards.'},
 {start:215,title:'Return to the question',text:'How many square yards does the town of 4.36 square miles cover? Compare your result with your prediction.',choices,long:true,correct:3,
 feedback:['Smaller units require more of them. Check the value at 1 square mile.','One conversion gives 7,673.6. What unit still needs converting?','That is less than one square mile. Check the point at 4.36.','Each square mile contains 3,097,600 square yards. The last 0.36 adds 1,115,136.'],
 explain:'4.36 × 1,760² = 13,505,536 square yards. The graph is straight because we multiply each area by the same constant.',
 visual:r=>board('Check the prediction',row('4 square miles','12,390,400 yd²')+row('0.36 square mile','1,115,136 yd²')+(r?eq('<mark>13,505,536 yd²</mark>'):''),'Add both parts of the town’s area.')},
 {start:240,title:'What is the area factor?',text:'A patio covers 12 square yards. A tree shades 36 square feet of the patio. One yard equals 3 feet. How many square feet are in one square yard?',choices:['3','9','6'],correct:1,
 feedback:['That measures just one edge.','Each of three rows holds three square feet.','Multiply the lengths instead of adding them.'],
 explain:'One square yard measures 3 feet by 3 feet. That gives 9 square feet.',
 visual:()=>board('Exit ticket · 1 of 3',row('Sides of a square yard','3 ft × 3 ft')+eq('<mark>9 ft²</mark>'),'Each small tile covers one square foot.')},
 {start:260,title:'How big is the patio?',text:'The patio covers 12 square yards. Find its area in square feet.',choices:['108','36','1,296'],correct:0,
 feedback:['Each of the 12 square yards contains 9 square feet.','You converted one dimension. How many square feet are in a square yard?','12 is already an area. Square the conversion factor alone.'],
 explain:'The patio covers 12 × 9 = 108 square feet.',
 visual:()=>board('Exit ticket · 2 of 3',row('Patio area','12 yd²')+eq('<mark>12 × 9 = 108 ft²</mark>'),'The smaller unit gives a larger count.')},
 {start:280,title:'How much lies in shade?',text:'The tree shades 36 square feet. How many square yards does that cover?',choices:['12','324','4'],correct:2,
 feedback:['Divide by the number of square feet in a square yard.','The entire patio covers just 12 square yards. Group the square feet into nines.','Four groups of nine square feet make 36 square feet.'],
 explain:'Divide 36 by 9 to get 4 square yards. Multiply by 9 to check.',
 visual:()=>board('Exit ticket · 3 of 3',row('Shaded area','36 ft²')+eq('<mark>36 ÷ 9 = 4 yd²</mark>'),'One third of the patio is shaded.')}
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
   if(done)sessionStorage.setItem('kjkportfolio.squareunits.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.squareunits.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
let area=0;
const examples=[1,4,4.36];
const fmt=n=>n.toLocaleString('en-US');
function graphInputs(){
 return `<div class="range">
 <label for="area">Square miles <output id="area-out" for="area"></output></label>
 <input type="range" id="area" min="0" max="5" step=".01" value="${area}">
 <div class="presets">${examples.map((v,k)=>'<button type="button" data-t="'+k+'">'+v+' mi²</button>').join('')}</div>
 <p id="trials" role="status"></p></div>`;
}
function graphBoard(){
 return '<figure class="board graph"><div class="legend"><span>Conversion</span><span>Your area</span></div><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(){
 const x=a=>70+a*95,y=m=>325-17*m;
 let grid='';
 for(let v=0;v<=16;v+=4)grid+=`<path d="M70 ${y(v)}H545" stroke="#47665e" stroke-width="1.6"/><text x="50" y="${y(v)+8}" text-anchor="end">${v}</text>`;
 for(let i=0;i<=5;i++)grid+=`<path d="M${x(i)} 53V325" stroke="#47665e" stroke-width="1.6"/><text x="${x(i)}" y="357" text-anchor="middle">${i}</text>`;
 const yards=Math.round(area*3097600),px=x(area),py=y(yards/1e6);
 return `<svg viewBox="0 0 590 410" role="img" aria-label="A line through the origin. ${area} square miles equals ${fmt(yards)} square yards." fill="#f3f8ed" font-size="25">
 <text x="70" y="27">Square yards (millions)</text>${grid}
 <text x="307" y="398" text-anchor="middle">Square miles</text>
 <path d="M70 53V325H545" stroke="#c8d9cf" stroke-width="2" fill="none"/>
 <path d="M70 325L545 ${y(15.488)}" stroke="#d9edbb" stroke-width="5"/>
 <path d="M70 ${py}H${px}V325" fill="none" stroke="#ffcf87" stroke-width="4" stroke-dasharray="10 8"/>
 <circle cx="${px}" cy="${py}" r="10" fill="#ffcf87" stroke="#102e29" stroke-width="2"/>
 </svg><div class="graph-label"><strong>${area} mi² = ${fmt(yards)} yd²</strong>${area} × 3,097,600 = ${fmt(yards)}<br>${area===4.36?'The town covers 0.36 mi² more than 4 mi².':'Each 1 mi² adds 3,097,600 yd².'}</div>`;
}
function drawModel(){
 $('area').value=area;
 $('area-out').value=area;
 $('area').setAttribute('aria-valuetext',area+(area===1?' square mile':' square miles'));
 $('chart').innerHTML=chart();
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(examples[b.dataset.t]===area)));
 const todo=examples.filter(a=>!seen.has(a));
 $('trials').textContent=todo.length?'Still to test · '+todo.join(', ')+' mi²':'All three tested. Compare the last two values.';
 ready('graph',!todo.length);
}
function selectArea(a){
 pause();area=a;
 if(examples.includes(a))seen.add(a);
 drawModel();
}
function move(v,manual=false){
 t=v;
 if(manual)selectArea(examples[v]);
 else {area=examples[v];drawModel();}
}
function enableGraph(){
 const chartBox=$('chart');
 $('area').addEventListener('input',e=>selectArea(e.target.valueAsNumber));
 function point(e){
  const s=chartBox.querySelector('svg');
  const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse()).x;
  const v=Math.max(0,Math.min(5,(x-70)/95));
  selectArea(examples.find(a=>Math.abs(v-a)<.065)??Math.round(v*100)/100);
 }
 chartBox.onpointerdown=e=>{
  if(e.button!==0||!e.target.closest('svg'))return;
  chartBox.setPointerCapture(e.pointerId);point(e);
 };
 chartBox.onpointermove=e=>{if(chartBox.hasPointerCapture(e.pointerId))point(e);};
 if(playing)area=examples[t];
 drawModel();
}

function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['One square yard','The whole patio','The shaded part'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/converting-square-units/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('One square yard','3 × 3 = 9 ft²')+row('The whole patio','12 × 9 = 108 ft²')+eq('<mark>36 ÷ 9 = 4 yd²</mark>'),'One third of the patio lies in shade. That is 36 of 108 square feet or 4 of 12 square yards.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('Patio area','12 yd²')+row('Shaded area','36 ft²')+eq('1 yd = 3 ft'),'Show your reasoning on paper. You can revise your answers before you see the results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/converting-square-units/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Move the slider, drag across the graph or choose a labeled area. Read the corresponding number of square yards.';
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
function graphAt(time){return time<198?0:time<206?1:2;}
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
function restart(){pause();setTicketSubmitted(false);first.clear();answers.clear();solved.clear();seen.clear();area=0;ready('practice',false);ready('graph',false);t=0;seek(0,true);}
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
