(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=['80 m²','96 m²','100 m²','104 m²'];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const scenes=[
 {start:0,title:'Will the changes cancel?',text:'The plants cover 100 m². Their area grows by 20% in week 1 and shrinks by 20% in week 2. Predict the final area.',choices,predict:true,
 feedback:['Which week have you accounted for?','Compare the two changes in square meters.','Do both weeks start with the same area?','Which change would have to be larger?'],
 explain:'For each week, identify the area that represents 100%.',visual:()=>board('The pond',row('Starting area','100 m²')+eq('+20% → −20%'),'Write down one reason for your choice.')},
 {start:20,title:'What does 20% mean?',text:'The plants cover 100 m². Which decimal represents the fraction of that area they gain in week 1?',choices:['0.02','0.20','2.00'],correct:1,
 feedback:['This is two hundredths. How many hundredths do you need?','Yes. Twenty hundredths is 0.20.','A factor of 2 represents 200%. Divide 20 by 100.'],
 explain:'Percent means per hundred. Divide 20 by 100 to get 0.20.',
 visual:r=>board('The rate',row('Write a fraction','20% = 20 / 100')+(r?eq('<mark>0.20</mark>'):''),'The decimal rate tells us what fraction to add.')},
 {start:45,title:'Which factor gives growth?',text:'The patch keeps all of its original area and gains another 20%. Which number multiplies the original area to give the new total?',choices:['0.20','0.80','1.20'],correct:2,
 feedback:['This gives only the gain. Include the original area too.','This would remove 20%. The patch grows in week 1.','Yes. You keep 100% and add 20%.'],
 explain:'The original area counts as 1 whole. Adding 0.20 gives a multiplier of 1.20.',
 visual:r=>board('Week 1',row('Original + gain','100% + 20%')+eq('1 + 0.20')+(r?eq('<mark>1.20</mark>'):''),'A growth factor is greater than 1.')},
 {start:75,title:'What starts week 2?',text:'Find the area after one week of growth. This will be the starting area for the decrease.',choices:['120 m²','100 m²','20 m²'],correct:0,
 feedback:['Yes. The area grows from 100 m² to 120 m².','This was the area before any growth.','This is the gain alone. What was there to begin with?'],
 explain:'Multiply 100 by 1.20. The first 100 m² and the extra 20 m² give 120 m².',
 visual:r=>board('New starting area',row('Area × growth factor','100 × 1.20')+(r?eq('<mark>120 m²</mark>'):''),'Circle this area on your paper. It becomes the new whole.')},
 {start:105,title:'Which factor gives decay?',text:'The patch loses 20% of its current area. Which multiplier gives the area that remains?',choices:['0.20','0.80','1.20'],correct:1,
 feedback:['This is the fraction lost. Subtract it from 1.','Yes. A loss of 20% leaves 80%.','That repeats the growth. The area decreases this week.'],
 explain:'Start with 1 whole and subtract 0.20. Multiply the current area by the remaining fraction, 0.80.',
 visual:r=>board('Week 2',row('Original − loss','100% − 20%')+eq('1 − 0.20')+(r?eq('<mark>0.80</mark>'):''),'A decay factor lies between 0 and 1.')},
 {start:135,title:'How much area is lost?',text:'The second week starts at 120 m². Find the size of the loss before you work out what remains.',choices:['20 m²','96 m²','24 m²'],correct:2,
 feedback:['That would be 20% of 100 m². Which area starts week 2?','This is what remains. Subtract it from 120 to find the loss.','Yes. One fifth of 120 m² is 24 m².'],
 explain:'The patch gains 20 m² but loses 24 m². Even though both rates are 20%, the second change applies to a larger patch.',
 visual:r=>board('Compare the changes',row('Week 1 gain','100 × 0.20 = 20')+row('Week 2 loss','120 × 0.20')+(r?eq('<mark>24 m²</mark>'):''),'Which change has the larger base?')},
 {start:165,title:'What if growth continues?',text:'Start again at 100 m². Which rule gives the area in square meters after <i>n</i> weeks of 20% growth, before any decay?',choices:['100(1.20)ⁿ','100 + 20n','100(0.80)ⁿ'],correct:0,long:true,
 feedback:['Yes. Each week contributes one more factor of 1.20.','That adds 20 m² every week. How much would you gain in week 2?','This models weekly decay. Choose a factor greater than 1.'],
 explain:'At two weeks, 100(1.20)² gives 144 m². Adding 20 m² twice gives 140 m². Repeated multiplication produces exponential growth.',
 visual:r=>board('Repeat the factor',row('One week','100 × 1.20')+row('Two weeks','100 × 1.20 × 1.20')+(r?eq('<mark>100(1.20)ⁿ</mark>'):''),'The exponent counts the weeks of growth.')},
 {start:195,title:'Which graph returns to 100?',graph:true,text:'Choose <strong>1, 2 and 4 weeks</strong> of growth. Each run has the same number of weeks of decay. Predict the final areas before changing the slider.',explain:'Only the fixed weekly changes cancel. Each pair of percentage factors gives 1.20 × 0.80 = 0.96.'},
 {start:220,title:'Return to the question',text:'The patch starts at 100 m², grows by 20% for one week, then shrinks by 20% for one week. How much area remains?',choices,correct:1,
 feedback:['You applied only the decrease. Begin with the growth factor.','Yes. The loss exceeds the gain by 4 m².','That would work for a fixed gain and loss of 20 m². Calculate 20% of 120.','The loss is larger than the gain. The patch must end below 100 m².'],
 explain:'100 × 1.20 × 0.80 = 96 m². The patch ends 4 m² smaller than it started.',
 visual:r=>board('Two ways to check',row('Use both factors','100 × 1.20 × 0.80')+row('Compare the changes','100 + 20 − 24')+(r?eq('<mark>96 m²</mark>'):''),'Compare your result with the prediction on your paper.')},
 {start:240,title:'What fraction remains?',text:'A copier reduces the printed area by 10% on each pass. It starts with a 200 cm² image. Which multiplier gives the area of the next copy?',choices:['0.10','0.90','1.10'],correct:1,
 feedback:['That is the fraction removed. Find the fraction kept.','Yes. Each copy retains 90% of the previous area.','This makes the image larger. The copier reduces the area.'],
 explain:'After the copier removes 10%, 90% remains. Use a factor of 0.90.',
 visual:()=>board('Exit ticket · 1 of 3',eq('1 − 0.10 = 0.90'),'Each pass keeps 90% of the current area.')},
 {start:260,title:'Which model fits three passes?',text:'Use each copy as the input for the next pass. Which expression gives the area in square centimeters after three passes?',choices:['200(0.90)³','200 − 3(20)','200(0.10)³'],correct:0,long:true,
 feedback:['Yes. Each of the three passes contributes a factor of 0.90.','That subtracts the same area on each pass. The base changes.','That would keep only 10% of each copy.'],
 explain:'Three passes give 200 × 0.90 × 0.90 × 0.90. The exponent counts passes.',
 visual:()=>board('Exit ticket · 2 of 3',eq('200(0.90)³'),'Start at 200 cm² and repeat the factor three times.')},
 {start:280,title:'What is the final area?',text:'Find the area of the third copy. Show the area after each pass on paper.',choices:['140 cm²','162 cm²','145.8 cm²'],correct:2,long:true,
 feedback:['That removes exactly 20 cm² each time. Calculate 10% of each new area.','This is the second copy. Apply the multiplier once more.','Yes. The third copy has area 145.8 cm².'],
 explain:'The areas are 180, 162 and 145.8 cm². The third pass removes 16.2 cm².',
 visual:()=>board('Exit ticket · 3 of 3',eq('162 − 16.2')+eq('<mark>145.8 cm²</mark>'),'Check by multiplying 200 by 0.90 cubed.')}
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
   if(done)sessionStorage.setItem('kjkportfolio.growth.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.growth.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=1,index=0,shown=false,anim=null;
const x=i=>66+62*i, y=a=>312-2*(a-80);
const area=a=>Number(a.toFixed(2)).toString();
function chart(n){
 const pts=Array.from({length:2*n+1},(_,i)=>[i,100*1.2**Math.min(i,n)*0.8**Math.max(0,i-n),100+20*Math.min(i,2*n-i)]);
 const end=pts[2*n][1], peak=pts[n][1], last=area(end), mark=n>2?'≈':'=';
 let grid='';
 for(let i=0;i<=8;i++)grid+=`<path d="M${x(i)} 32V312"/><text x="${x(i)}" y="342">${i}</text>`;
 for(let j=80;j<=220;j+=20)grid+=`<path d="M66 ${y(j)}H562"/><text x="33" y="${y(j)+7}">${j}</text>`;
 const trace=k=>pts.map(p=>x(p[0])+','+y(p[k])).join(' ');
 const desc=`Week ${n} is the end of growth. At week ${2*n}, the percentage model ends at ${last} square meters and the fixed model ends at 100 square meters.`;
 return `<svg viewBox="0 0 600 388" role="img" aria-label="${desc}">
 <g stroke="#47645a" fill="#ecf6ef" text-anchor="middle" font-size="22" font-family="Arial,sans-serif">${grid}
 <text x="314" y="378">Week</text><text x="118" y="21">Area (m²)</text></g>
 <path d="M66 272H562" stroke="#96ac9e" stroke-width="2"/>
 <path d="M${x(n)} 32V312" stroke="#ebf6eb" stroke-width="2.5" stroke-dasharray="4 6"/>
 <polyline fill="none" stroke="#d6e9b5" stroke-width="5" points="${trace(1)}"/>
 <polyline fill="none" stroke="#ffcf87" stroke-width="4" stroke-dasharray="10 7" points="${trace(2)}"/>
 ${pts.map(([i,a,b])=>`<circle cx="${x(i)}" cy="${y(a)}" r="6" fill="#d6e9b5"/><rect x="${x(i)-4}" y="${y(b)-4}" width="8" height="8" fill="#ffcf87"/>`).join('')}
 <circle cx="${x(n)}" cy="${y(peak)}" r="13" stroke="#fff" fill="none" stroke-width="3"/>
 <circle id="moving-point" cx="${x(2*n)}" cy="${y(end)}" r="6" fill="#d6e9b5"/>
 </svg><div class="graph-label">Week ${n} · Growth ends at ${area(peak)} m².<br>Week ${2*n} · Fixed change ends at 100 m².<strong id="growth-rule">20% model · 100(0.96)<sup>${n}</sup> ${mark} ${last} m²</strong></div>`;
}
function graphBoard(){
 return '<figure class="board graph"><div class="legend"><span>20% per week</span><span>20 m² per week</span></div><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function graphInputs(){
 return '<div class="range"><label for="level">Weeks per phase <output id="value" for="level"></output></label><input id="level" type="range" min="1" max="4" step="1" value="'+t+'"><div class="presets">'+[1,2,3,4].map(n=>'<button type="button" data-t="'+n+'">'+n+'</button>').join('')+'</div><p id="trials"></p></div>';
}
function move(v){
 t=Math.max(1,Math.min(4,Math.round(v)));
 $('level').value=t;
 $('value').textContent=t+(t===1?' week':' weeks');
 $('level').setAttribute('aria-valuetext',$('value').textContent+' per phase');
 $('chart').innerHTML=chart(t);
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.t)===t)));
 seen.add(t);
 const todo=[1,2,4].filter(v=>!seen.has(v));
 $('trials').textContent=todo.length?'Still to test · '+todo.join(', '):'All three comparisons complete';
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
   const week=Math.min(4,Math.max(1,Math.round((p.x-66)/62)));
   if(week!==t)move(week);
 }
 plot.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||!e.target.closest('svg'))return;
   pause();plot.setPointerCapture(e.pointerId);apply(e);
 });
 plot.addEventListener('pointermove',e=>{if(plot.hasPointerCapture(e.pointerId))apply(e);});
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Find the multiplier','Model three passes','Check the area'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/exponential-growth-and-decay/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Fraction kept','1 − 0.10 = 0.90')+row('Three passes','200 × (0.90)³')+eq('<mark>145.8 cm²</mark>'),'The areas go from 200 to 180 to 162 to 145.8 cm². The amount removed changes each time.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('Original area','200 cm²')+row('Reduction per pass','10%')+row('Number of passes','3'),'Each pass reduces the current printed area. Show your work on paper.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/exponential-growth-and-decay/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Drag the vertical line to choose when growth ends, or use the slider or numbered buttons.';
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
function graphAt(time){return time<202?1:time<210?2:4;}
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
function restart(){pause();setTicketSubmitted(false);first.clear();answers.clear();solved.clear();seen.clear();ready('practice',false);ready('graph',false);t=1;seek(0,true);}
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
