(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["The estimated number of employees when the restaurant opened", "The increase in the estimated number of employees per year", "The number of years the restaurant has been open", "The percent increase in the number of employees each year"];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const scenes=[
 {start:0,title:'What does the 5 represent?',text:'The equation <i>E</i>(<i>t</i>) = 5(1.8)<sup><i>t</i></sup> gives the estimated number of employees at a restaurant, where <i>t</i> is the number of years since the restaurant opened. <strong>Which of the following is the best interpretation of the number 5 in this context?</strong>',choices,long:true,predict:true,
 feedback:['What time would you substitute to test that idea?','How many employees would you expect after the first year?','Which symbol changes as each year passes?','What factor would you use for a 5% increase?'],
 explain:'Test your idea on opening day and again one year later. Write your prediction and your reason on paper.',
 visual:()=>board('The restaurant',row('Estimated employees','E(t) = 5(1.8)<sup>t</sup>')+row('Years since opening','t'),'Which part of the equation tells you how many people worked on opening day?')},
 {start:20,title:'When does the clock start?',text:'The restaurant has just opened its doors. Which value of <i>t</i> describes that moment?',choices:['t = 1','t = 0','t = 5'],correct:1,
 feedback:['At t = 1, a full year has passed. How many years have passed on opening day?','No years have passed on opening day.','That would be the fifth anniversary. Count the years since opening.'],
 explain:'The variable t measures elapsed time in years. On the first day, there have been zero anniversaries.',
 visual:r=>board('Read the variable',row('Years since opening','t')+row('First anniversary','t = 1')+(r?eq('<mark>Opening day · t = 0</mark>'):''),'Imagine counting anniversaries.')},
 {start:45,title:'Where does the zero go?',text:'Use opening day to evaluate the model. Which expression gives <i>E</i>(0)?',choices:['0(1.8)⁵','5(1.8)¹','5(1.8)⁰'],correct:2,
 feedback:['Keep the 5 in front. Which symbol represents years?','This would give the estimate on the first anniversary.','Replace both occurrences of t with zero.'],
 explain:'In E(t) = 5(1.8)ᵗ the time appears in the input and in the exponent. Both become zero.',
 visual:r=>board('Substitute',row('The model','E(t) = 5(1.8)<sup>t</sup>')+row('Opening day','t = 0')+(r?eq('<mark>E(0) = 5(1.8)⁰</mark>'):''),'Keep the initial number and the base in place.')},
 {start:75,title:'What is 1.8⁰?',text:'Divide by 1.8 each time you lower the exponent by one. Take one more step back from the first power.',choices:['1','0','1.8'],correct:0,
 feedback:['Dividing 1.8 by itself gives 1.','A zero exponent asks for a power. Try dividing 1.8 by itself.','That is the first power. Divide by the base one more time.'],
 explain:'1.8² = 3.24. Divide by 1.8 to get 1.8¹ = 1.8. Divide again to get 1.8⁰ = 1.',
 visual:r=>board('Evaluate the power',row('Second power','1.8² = 3.24')+row('First power','1.8¹ = 3.24 ÷ 1.8')+(r?eq('<mark>1.8⁰ = 1.8 ÷ 1.8 = 1</mark>'):''),'Each division takes you back one power.')},
 {start:105,title:'Which point is opening day?',text:'The horizontal coordinate is time. The vertical coordinate is the estimated number of employees. Which point represents the restaurant at opening?',choices:['(5, 0)','(0, 5)','(0, 1)'],correct:1,
 feedback:['This puts five years on the clock. Which coordinate records time?','The staff estimate is 5 when t is zero.','One is the value of the power alone. Multiply it by the 5 in front.'],
 explain:'E(0) = 5 × 1 = 5 employees. The vertical intercept is (0, 5).',
 visual:r=>board('Interpret the result',row('Time, employees','(t, E(t))')+row('At opening','E(0) = 5 × 1')+(r?eq('<mark>(0, 5)</mark>'):''),'Give the time first and the estimate second.')},
 {start:135,title:'How much did the estimate increase?',text:'The restaurant started with five employees. Find the estimate at the first anniversary, then subtract the original number.',choices:['5','9','4'],correct:2,
 feedback:['Five is the initial value. Compare it with the estimate at year one.','Nine is the new estimate. Subtract the original five to find the increase.','The estimate goes from five to nine. The increase is four employees.'],
 explain:'The first estimate after opening is E(1) = 5 × 1.8 = 9. The increase is 9 − 5 = 4 employees.',
 visual:r=>board('Compare estimates',row('Opening day','E(0) = 5')+row('First anniversary','E(1) = 5 × 1.8')+(r?eq('<mark>9 − 5 = 4</mark>'):''),'Subtract the starting value from the new value.')},
 {start:165,title:'What is the annual growth rate?',text:'Each year the estimate is 1.8 times the previous estimate. What is the annual percent increase?',choices:['80%','180%','5%'],correct:0,
 feedback:['The extra 0.8 is an 80% increase.','180% includes the original 100%. How much is extra?','Five counts employees at opening. Use the factor 1.8 for the rate.'],
 explain:'The growth factor is 1.8. Subtract 1 to get 0.8, or 80%. You can also divide the first increase, 4, by the original 5.',
 visual:r=>board('Find the rate',row('Annual factor','9 ÷ 5 = 1.8')+row('Fraction added','1.8 − 1')+(r?eq('<mark>4 ÷ 5 = 80%</mark>'):''),'Use the original amount as the denominator.')},
 {start:195,title:'Which slider moves the starting point?',graph:true,text:'Try <strong>8 employees</strong> at the original factor. Return to the original model and try a factor of <strong>1.2</strong>. Compare years 0 and 1. A decimal is a model estimate. An actual head count is a whole number.',explain:'The initial value moves the vertical intercept. The factor changes the curve after opening.'},
 {start:220,title:'Return to the question',text:'In <i>E</i>(<i>t</i>) = 5(1.8)<sup><i>t</i></sup>, what does the 5 represent? Compare your answer with your prediction.',choices,long:true,correct:0,
 feedback:['At year zero the model estimates five employees.','The estimate rises by four in the first year. Try t = 0.','The variable t measures years.','The annual percent increase is 80%. Look at the point where t = 0.'],
 explain:'Choice A follows from E(0) = 5. The factor sets the annual change and the 5 sets the starting value.',
 visual:r=>board('Check the prediction',row('Initial value','E(0) = 5')+row('Annual factor','1.8')+(r?eq('<mark>5 at opening</mark>'):''),'Explain your choice using the vertical intercept.')},
 {start:240,title:'What was the original value?',text:'A camera’s estimated value in dollars is <i>V</i>(<i>t</i>) = 800(0.75)<sup><i>t</i></sup>, where <i>t</i> is the number of years since purchase. What was the camera worth on the purchase date?',choices:['$600','$800','$200'],correct:1,
 feedback:['That is the value after one year. Use t = 0.','At t = 0 the factor becomes 1, leaving $800.','That is how much value the camera loses in the first year.'],
 explain:'When the camera was purchased, t = 0. Its value was 800 × 1 = $800.',
 visual:()=>board('Exit ticket · 1 of 3',row('At purchase','V(0) = 800(0.75)⁰')+eq('<mark>$800</mark>'),'The initial value occurs at year zero.')},
 {start:260,title:'What percent does it lose?',text:'What percentage of its value does the camera lose each year? Show how you used the annual factor.',choices:['25%','75%','0.75%'],correct:0,
 feedback:['The camera keeps 75% and loses the other 25%.','75% is the part retained. Subtract it from the whole.','Convert 0.75 to a percentage, then find the part lost.'],
 explain:'Each year the camera retains 0.75 of its previous value. The decrease is 1 − 0.75 = 0.25, or 25%.',
 visual:()=>board('Exit ticket · 2 of 3',row('Retained each year','75%')+eq('<mark>100% − 75% = 25%</mark>'),'The amount retained and the amount lost add up to the whole.')},
 {start:280,title:'What is it worth after two years?',text:'Find the camera’s estimated value two years after purchase. Show both years on paper.',choices:['$400','$600','$450'],correct:2,
 feedback:['This subtracts $200 twice. Take a quarter of the new value in the second year.','That is the first year. Apply the factor one more time.','Multiplying $600 by 0.75 gives $450.'],
 explain:'The camera is worth $800 × 0.75 = $600 after a year. It is worth $600 × 0.75 = $450 after two years.',
 visual:()=>board('Exit ticket · 3 of 3',row('Year one','$800 × 0.75 = $600')+eq('<mark>$600 × 0.75 = $450</mark>'),'The camera loses $200 in the first year and $150 in the second.')}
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
   if(done)sessionStorage.setItem('kjkportfolio.interpreting.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.interpreting.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
let initial=5, factor=1.8;
const examples=[[5,1.8],[8,1.8],[5,1.2]];
const fmt=n=>Number(n.toFixed(2)).toString();
function graphInputs(){
 return `<div class="range">
  <label for="initial">Initial employees <output id="initial-out" for="initial"></output></label>
  <input type="range" id="initial" min="1" max="10" step="1" value="${initial}">
  <label for="factor">Annual factor <output id="factor-out" for="factor"></output></label>
  <input type="range" id="factor" min="0.5" max="2" step="0.1" value="${factor}">
  <div class="presets"><button type="button" data-t="0">Original</button><button type="button" data-t="1">Start at 8</button><button type="button" data-t="2">Factor 1.2</button></div>
  <p id="trials" role="status"></p></div>`;
}
function graphBoard(){
 return '<figure class="board graph"><div class="legend"><span>Your model</span><span>Original</span></div><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(){
 // A common scale keeps both intercepts fixed when only the multiplier changes.
 const x=n=>68+231*n,y=v=>322-6.9*v;
 const line=(a,b)=>Array.from({length:101},(_,i)=>x(i/50).toFixed(2)+','+y(a*b**(i/50)).toFixed(2)).join(' ');
 const y1=fmt(initial*factor),y2=fmt(initial*factor*factor);
 const original=initial===5&&factor===1.8;
 let grid='',points='';
 for(let v=0;v<=40;v+=10){
  grid+=`<path d="M68 ${y(v)}H548" stroke="#456259" stroke-width="1.6"/><text x="50" y="${y(v)+8}" text-anchor="end">${v}</text>`;
 }
 for(let n=0;n<=2;n++){
  grid+=`<path d="M${x(n)} 46V322" stroke="#456259" stroke-width="1.6"/><text x="${x(n)}" y="356" text-anchor="middle">${n}</text>`;
  points+=`<circle cx="${x(n)}" cy="${y(initial*factor**n)}" r="9" fill="#d9edbb" stroke="#112e2a" stroke-width="2"/>`;
 }
 const pct=Math.round(Math.abs(factor-1)*100);
 const rate=pct===0?'No change':pct+'% '+(factor>1?'growth':'decrease');
 return `<svg viewBox="0 0 590 402" role="img" aria-label="Estimated employees at years zero, one and two. Original model 5, 9, 16.2. Your model ${initial}, ${y1}, ${y2}." font-size="25" fill="#f3f8ed">
 <text x="68" y="26">Estimated employees</text>${grid}
 <text x="300" y="392" text-anchor="middle">Years since opening</text>
 <path d="M68 46V322H548" stroke="#c8d9cf" stroke-width="2" fill="none"/>
 <polyline points="${line(5,1.8)}" fill="none" stroke="#ffcf87" stroke-width="${original?10:4.5}" stroke-dasharray="12 8"/>
 <polyline points="${line(initial,factor)}" fill="none" stroke="#d9edbb" stroke-width="5"/>${points}
 <text x="80" y="${y(initial)-26}" fill="#d9edbb" font-size="29" font-weight="600" stroke="#112e2a" style="stroke:#112e2a;stroke-width:6px;paint-order:stroke">(0, ${initial})</text>
 </svg><div class="graph-label"><strong>E(t) = ${initial}(${factor.toFixed(1)})<sup>t</sup> · ${rate} per year</strong>Year 0 · ${initial} &nbsp; Year 1 · ${y1} &nbsp; Year 2 · ${y2}<br>${original?'The two curves coincide.':initial===5?'Both curves start at 5 employees.':'The starting point moved from 5 to '+initial+'.'}</div>`;
}
function drawModel(){
 $('initial').value=initial;
 $('factor').value=factor;
 $('initial-out').value=initial;
 $('factor-out').value=factor.toFixed(1);
 $('initial').setAttribute('aria-valuetext',initial+(initial===1?' employee':' employees'));
 $('chart').innerHTML=chart();
 document.querySelectorAll('[data-t]').forEach(b=>{
  const [a,f]=examples[b.dataset.t];
  b.setAttribute('aria-pressed',String(a===initial&&f===factor));
 });
 const todo=['initial value','annual factor'].filter(k=>!seen.has(k));
 $('trials').textContent=todo.length?'Still to test · '+todo.join(' and '):'Both comparisons complete. Explain which slider moves the starting point.';
 ready('graph',!todo.length);
}
function move(v,manual=false){
 t=v;
 [initial,factor]=examples[v];
 if(manual&&v>0)seen.add(v===1?'initial value':'annual factor');
 drawModel();
}
function enableGraph(){
 for(const id of ['initial','factor']){
  $(id).addEventListener('input',e=>{
   pause();
   if(id==='initial')initial=e.target.valueAsNumber;
   else factor=e.target.valueAsNumber;
   seen.add(id==='initial'?'initial value':'annual factor');
   drawModel();
  });
 }
 drawModel();
}

function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Find the original value','Interpret the annual factor','Calculate the two-year value'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/interpreting-exponential-functions/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('At purchase','V(0) = $800')+row('Annual decrease','1 − 0.75 = 25%')+eq('<mark>V(2) = $450</mark>'),'The camera keeps 75% of its value each year. Its value falls from $800 to $600, then to $450.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('Estimated value in dollars','V(t) = 800(0.75)<sup>t</sup>')+row('Time since purchase','t years'),'Show your reasoning on paper. You can revise your answers before you see the results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/interpreting-exponential-functions/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Move each slider separately. Watch the point at year zero and compare the two estimates at year one.';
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
function graphAt(time){return time<203?0:time<211?1:2;}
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
function restart(){pause();setTicketSubmitted(false);first.clear();answers.clear();solved.clear();seen.clear();initial=5;factor=1.8;ready('practice',false);ready('graph',false);t=0;seek(0,true);}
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
