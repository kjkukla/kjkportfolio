(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["(r, −9r/7 + 27/7)", "(r, −7r/9 + 3)", "(−7r/9 + 3, r)", "(−9r/7 + 3, r)"];
const pairs=["<span class=\"point-pair\" role=\"math\" aria-label=\"(r, −9r/7 + 27/7)\">(<i>r</i>, −<span class=\"pq-frac\"><span>9<i>r</i></span><span>7</span></span> + <span class=\"pq-frac\"><span>27</span><span>7</span></span>)</span>", "<span class=\"point-pair\" role=\"math\" aria-label=\"(r, −7r/9 + 3)\">(<i>r</i>, −<span class=\"pq-frac\"><span>7<i>r</i></span><span>9</span></span> + 3)</span>", "<span class=\"point-pair\" role=\"math\" aria-label=\"(−7r/9 + 3, r)\">(−<span class=\"pq-frac\"><span>7<i>r</i></span><span>9</span></span> + 3, <i>r</i>)</span>", "<span class=\"point-pair\" role=\"math\" aria-label=\"(−9r/7 + 3, r)\">(−<span class=\"pq-frac\"><span>9<i>r</i></span><span>7</span></span> + 3, <i>r</i>)</span>"];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const practice=[
 ['Read the pair','In the ordered pair (r, y), which coordinate is r?',['y','x','Both'],1,
 ['The second coordinate is y. Which entry comes first?','The first entry is x, so x = r.','The two coordinates need not be equal.'],'The usual order','(x, y)','The given pair','(r, y)','x = r','Read the first entry as x and the second as y.'],
 ['Reverse the order','At r = 0, C gives (3, 0). What does 7x + 9y equal at that point?',['27','3','21'],2,
 ['That is the sum at (0, 3). Check the order.','Multiply the first coordinate by 7.','The sum is 21, so C fails at zero.'],'Choice C at zero','(3, 0)','Substitute','7(3) + 9(0)','21 ≠ 27','One counterexample is enough to rule out C.'],
 ['Isolate the y term','Use x = r in 7x + 9y = 27. What does 9y equal?',['27 − 7r','27 + 7r','27 − r'],0,
 ['Subtract 7r from both sides.','To cancel the positive term, subtract it.','The term to subtract includes the coefficient 7.'],'Substitute','7r + 9y = 27','Subtract','7r − 7r + 9y = 27 − 7r','9y = 27 − 7r','Subtract the entire term on both sides.'],
 ['Find y','Divide 9y = 27 − 7r by 9. Which expression gives y?',['3 − 7r','3 − 7r/9','27 − 7r/9'],1,
 ['Divide the term with r by 9 as well.','Both terms on the right were divided by 9.','Divide 27 by 9 too.'],'Divide by 9','y = (27 − 7r)/9','Separate the terms','27/9 − 7r/9','y = 3 − 7r/9','Keep the minus sign with the variable term.'],
 ['Build the point','With x = r and y = 3 − 7r/9, which pair has the correct order?',['(3 − 7r/9, r)','(r, 3 + 7r/9)','(r, −7r/9 + 3)'],2,
 ['Read the first coordinate. It must be r here.','Look at the sign of the variable term.','The first entry is r and the second is the value of y.'],'First coordinate','x = r','Second coordinate','y = 3 − 7r/9','(r, −7r/9 + 3)','Moving the negative term to the front leaves its sign unchanged.'],
 ['Prove the rule','Which expression shows why the sum stays at 27 for every r?',['7r − 7r + 27','7r − 7r + 3','7r + 7r + 27'],0,
 ['The opposite terms cancel for any value of r.','Multiply 3 by 9 too.','The coefficient of r in y is negative.'],'Substitute both entries','7r + 9(−7r/9 + 3)','Distribute the 9','7r − 7r + 27','27 = 27','This equality holds for all real r, including fractions and negative numbers.']
];
const transfer='On the line 2x + 5y = 20, a point has the form (x, r).';
const exit=[
 ['Read the new pair','Which variable does r replace?',['x','y','Both'],1,['Look at the second position.','The second entry represents y, so y = r.','Only the second entry is given as r.'],'2x + 5r = 20'],
 ['Find the new point','Which ordered pair works for every r?',['(10 − 5r/2, r)','(r, 10 − 5r/2)','(10 − 5r, r)'],0,['Subtract 5r and divide both terms by 2. Put x first.','The given pair has r in the second position.','Divide the term with r by 2 as well.'],'(10 − 5r/2, r)'],
 ['Check every input','Which statement proves the rule for every real r?',['It works at r = 0.','It works at r = 0 and r = 2.','After substitution, 20 − 5r + 5r equals 20 for every r.'],2,['One example checks one input.','Both checks work. Explain why the sum cannot change.','The opposite terms cancel for any real input.'],'20 = 20']
];
const rawPlot="<svg viewBox=\"0 0 410 162\" role=\"img\" aria-label=\"7x plus 9y equals 27. The first coordinate is x and the second is y.\" font-size=\"47\" fill=\"#f9fbf0\" text-anchor=\"middle\" font-family=\"Georgia,serif\"><text x=\"205\" y=\"70\">7<tspan font-style=\"italic\">x</tspan> + 9<tspan font-style=\"italic\">y</tspan> = 27</text><text x=\"205\" y=\"130\" font-size=\"35\" fill=\"#ffd18b\">(<tspan font-style=\"italic\">x</tspan>, <tspan font-style=\"italic\">y</tspan>)</text></svg>";
const promptText="For each real number <i>r</i>, <strong>which of the following points lies on the graph of the given equation in the <i>xy</i>-plane?</strong>";
const scenes=[
 {start:0,title:'Which point stays on the line?',text:promptText,choices,long:true,predict:true,
 feedback:['What happens at zero?','What does the second coordinate become at zero?','Which coordinate is r?','How would you find x when y is given?'],
 explain:'Keep a record of your prediction. Try zero first, then substitute the expressions.',
 visual:()=>board('The equation',rawPlot,'Read x first and y second.')},

 ...practice.map(([title,text,choices,correct,feedback,l1,v1,l2,v2,result,explain],i)=>({
  start:[20,60,100,120,140,165][i],title,text,choices,correct,feedback,explain,long:i>=4,
  visual:r=>board('Step '+(i+1)+' of 6',(i===0?rawPlot:row(l1,v1)+row(l2,v2))+(r?eq('<mark>'+result+'</mark>'):''),r?explain:'Try this step on paper before checking your answer.')
 })),
 {start:190,graph:true,title:'Which point stays on the line?',text:'Select 27/16 and test A, B and C. Then try zero and compare all four choices. Which ones miss the line?'},
 {start:215,title:'Check your prediction',text:promptText,choices,long:true,correct:1,
 feedback:['A misses at zero. It gives (0, 27/7).','The terms with r cancel, so the sum is always 27.','C switches the coordinates of B. Try zero.','For y = r, the constant in x would be 27/7.'],
 explain:'B gives 7r + 9(−7r/9 + 3) = 7r − 7r + 27. The sum is 27 for every real r.',
 visual:r=>board('Check both coordinates',r?row('Substitute B','7r + 9(−7r/9 + 3)')+row('Distribute','7r − 7r + 27 = 27'):rawPlot,'Which part of your calculation works for every input?')},
 ...exit.map(([title,prompt,choices,correct,feedback,result],i)=>({
  start:240+20*i,title,text:transfer+' '+prompt,choices,long:i>0,correct,feedback,explain:feedback[correct],
  visual:r=>board('The new line',row('Equation','2x + 5y = 20')+row('Point','(x, r)')+(r?eq('<mark>'+result+'</mark>'):''),r?feedback[correct]:'Show why your rule works.')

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
   if(done)sessionStorage.setItem('kjkportfolio.pointsonaline.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.pointsonaline.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
// Express every sampled coordinate as a rational number. One step of the
// slider is 1/16, so the common input 27/16 can be tested exactly.
let tickValue=27;
function fraction(n,d){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const divisor=gcd(Math.abs(n),d);
 return (n<0?'−':'')+Math.abs(n)/divisor+(d===divisor?'':'/'+(d/divisor));
}
function graphInputs(){
 return '<div class="range"><label for="level">Value of r <output id="value" for="level"></output></label><input id="level" type="range" min="-3" max="5" step="0.0625" value="'+tickValue/16+'">'+
 '<div class="samples">'+[-32,0,27,48].map(n=>'<button type="button" data-sample="'+n+'" aria-label="Set r to '+fraction(n,16)+'">'+fraction(n,16)+'</button>').join('')+'</div>'+
 '<div class="presets">'+pairs.map((p,i)=>'<button type="button" data-t="'+i+'"><small>'+'ABCD'[i]+'</small>'+p+'</button>').join('')+'</div><p id="trials" role="status"></p></div>';
}
function graphBoard(){
 return '<figure class="board graph"><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(which,n){
 // Common denominator 16 × 7 × 9 keeps the substitution test exact.
 const d=1008,r=n*63,first=9*(27*16-9*n),second=7*(27*16-7*n);
 const [u,v]=[[r,first],[r,second],[second,r],[9*(21*16-9*n),r]][which];
 const sum=7*u+9*v, on=sum===27*d, x=u/d, y=v/d;
 const pair='('+fraction(u,d)+', '+fraction(v,d)+')';
 const X=w=>168+32*w,Y=h=>278-32*h;
 const msg=on?'On the line':'Off the line';
 const calc='7x + 9y = '+fraction(sum,d)+(on?'':' ≠ 27');
 const input=fraction(n,16);
 let svg=`<svg viewBox="0 0 470 446" role="img" aria-label="Choice ${'ABCD'[which]} at r = ${input}. ${pair}. ${msg}." font-family="Arial,sans-serif" font-size="19" fill="#fbf8ed">`;
 for(let i=-4;i<=8;i++){
  svg+=`<path d="M${X(i)} 22V406 M40 ${Y(i)}H424" stroke="${i?'#34534b':'#aac1b7'}" stroke-width="${i?1.2:2.6}"/>`;
  if(i%2===0){
   svg+=`<text x="${X(i)}" y="432" text-anchor="middle">${i}</text><text text-anchor="end" x="31" y="${Y(i)+7}">${i}</text>`;
  }
 }
 svg+=`<g font-size="23" font-family="Georgia,serif" font-style="italic"><text x="440" y="285">x</text><text x="180" y="21">y</text></g><path d="M40 ${Y(55/9)} L424 ${Y(-29/9)}" stroke="#daf1b5" stroke-width="5"/>`;
 if(!on)svg+=`<path d="M${X(x)} ${Y(y)}V${Y(3-7*x/9)}" stroke="#ffcf84" stroke-width="3" stroke-dasharray="5 3"/>`;
 svg+=`<circle cx="${X(x)}" cy="${Y(y)}" r="10" stroke="#0a2f27" stroke-width="3" fill="#ffcf84"/></svg>`;
 return eq('7x + 9y = 27')+svg+`<div class="graph-label"><strong>${'ABCD'[which]} &nbsp; ${pair} · ${msg}</strong>${calc}<br>${on?'Does it stay on the line at another input?':'This input rules out the choice.'}</div>`;
}
function move(v,manual=false){
 if(v>=0)t=v;
 tickValue=Math.round(16*Number($('level').value));
 const value=fraction(tickValue,16);
 $('level').setAttribute('aria-valuetext',value);
 $('value').textContent=value;
 $('chart').innerHTML=chart(t,tickValue);
 if(manual)seen.add(t);
 document.querySelectorAll('[data-sample]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.sample)===tickValue)));
 document.querySelectorAll('.presets button').forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',String(i===t));
  btn.querySelector('small').textContent='ABCD'[i]+(seen.has(i)?' ✓':'');
 });
 const left=[0,1,2,3].map(i=>seen.has(i)?'':'ABCD'[i]).filter(Boolean);
 $('trials').textContent=left.length?'Still to test · '+left.join(', '):'All four tested. Why does one input fail to settle the question?';
 ready('graph',seen.size===4);
}
function enableGraph(){
 $('level').addEventListener('input',()=>{pause();move(-1,true);});
 document.querySelectorAll('[data-sample]').forEach(btn=>btn.addEventListener('click',()=>{
  pause();$('level').value=Number(btn.dataset.sample)/16;move(-1,true);
 }));
 move(t);
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Read the pair','Find the point','Prove the rule'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/points-on-a-line/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Second coordinate','y = r')+row('Ordered pair','(10 − 5r/2, r)')+eq('<mark>20 − 5r + 5r = 20</mark>'),'The terms involving r cancel for every input.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('The new line','2x + 5y = 20')+row('The given pair','(x, r)'),'Show your work on paper. You can revise your answers before you see your results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/points-on-a-line/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Select each pair and move the slider to test different values of r.';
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
