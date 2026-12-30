(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["−481/4", "−100", "−319/4", "−9/2"];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const scenes=[
 {start:0,title:'Which height gives one point?',text:'In the <i>xy</i>-plane, the graph of the equation <i>y</i> = −<i>x</i>² + 9<i>x</i> − 100 intersects the line <i>y</i> = <i>c</i> at exactly one point. <strong>What is the value of <i>c</i>?</strong>',choices,predict:true,
 feedback:['Is that height above or below −100?','Can you find a second point at that height?','How could you verify that the line touches only once?','Are you looking for an x-value or a y-value?'],
 explain:'Start with one answer you can test easily. Try putting x = 0 into the equation.',
 visual:()=>board('The problem',row('Parabola','y = −x² + 9x − 100')+row('Horizontal line','y = c'),'Sketch your prediction. Explain why you chose that height.')},
 {start:20,title:'What does the line tell us?',text:'Test choice B, <i>c</i> = −100. Which equation gives every <i>x</i>-value where that horizontal line meets the curve?',choices:['−x² + 9x − 100 = 0','−x² + 9x − 100 = −100','x = −100'],long:true,correct:1,
 feedback:['That would find places where the height is zero. Try the height of the line.','At each intersection the curve and the line have the same y-value, −100.','This draws a vertical line. Which coordinate stays fixed on a horizontal line?'],
 explain:'Every point on the horizontal line has y = −100. Set the expression for the height of the curve equal to −100.',
 visual:r=>board('Test a height',row('The curve','y = −x² + 9x − 100')+row('Choice B','y = −100')+(r?eq('<mark>−x² + 9x = 0</mark>'):''),'At a shared point, the two heights agree.')},
 {start:45,title:'Is there a second point?',text:'Adding 100 to both sides gives −<i>x</i>² + 9<i>x</i> = 0. Factor and find every solution.',choices:['0 only','0 and −9','0 and 9'],correct:2,
 feedback:['The first factor is zero at x = 0. What makes the second factor zero?','Check 9 − (−9). Does that equal zero?','Either x = 0 or 9 − x = 0. The line meets the curve twice.'],
 explain:'The product x(9 − x) is zero when x is zero or nine. The two points are (0, −100) and (9, −100).',
 visual:r=>board('Factor',row('Equal heights','−x² + 9x = 0')+row('A product of two factors','x(9 − x) = 0')+(r?eq('<mark>x = 0 or x = 9</mark>'):''),'Check both factors before you decide.')},
 {start:75,title:'Where is the axis of symmetry?',text:'At the same height, the two points lie equally far from the axis. Find the vertical line halfway between them.',choices:['x = 9/2','x = −9/2','y = 9/2'],correct:0,
 feedback:['The average of zero and nine is 4.5. The vertex lies on x = 4.5.','The midpoint must lie between zero and nine. Check the sign.','That line is horizontal. The axis is vertical and has a fixed x-coordinate.'],
 explain:'Add the two x-values and divide by two. This gives the horizontal position of the vertex. You still need its height.',
 visual:r=>board('Use symmetry',row('Points at equal heights','(0, −100) and (9, −100)')+row('Midpoint calculation','(0 + 9) ÷ 2')+(r?eq('<mark>x = 9/2</mark>'):''),'Picture folding the graph so the two points meet.')},
 {start:105,title:'How do the signs work?',text:'Substitute 9/2 for <i>x</i>. Which expression gives the vertex height with a common denominator of four?',choices:['(81 + 162 − 400)/4','(−81 + 162 − 400)/4','(−81 + 81 − 400)/4'],long:true,correct:1,
 feedback:['Square the fraction first. The minus sign in front of the squared term remains.','The first term is −81/4, the second is 162/4 and the last is −400/4.','The second term is 81/2. Multiply its numerator and denominator by two.'],
 explain:'−(9/2)² = −81/4. The term 9(9/2) is 81/2, or 162/4. The constant −100 equals −400/4.',
 visual:r=>board('Substitute',row('Original equation','y = −x² + 9x − 100')+row('Use the axis','<span class="compact">−(9/2)² + 9(9/2) − 100</span>')+(r?eq('<mark>(−81 + 162 − 400)/4</mark>'):''),'Keep the minus sign outside the square.')},
 {start:135,title:'Which coordinate gives c?',text:'The vertex has <i>x</i> = 9/2 and <i>y</i> = (−81 + 162 − 400)/4. Which value of <i>c</i> puts the horizontal line through the vertex?',choices:['9/2','−481/4','−319/4'],correct:2,
 feedback:['That gives the horizontal position. A line of the form y = c has a fixed height.','The first two numerators add to positive 81. Subtract 400 from that result.','The y-coordinate of the vertex is −319/4. That is the height we need.'],
 explain:'The numerator is 81 − 400 = −319. The vertex is (9/2, −319/4), so c = −319/4.',
 visual:r=>board('Read the height',row('Position','x = 9/2')+row('Height','y = (81 − 400)/4')+(r?eq('<mark>c = −319/4</mark>'):''),'A horizontal line has the same height at every point.')},
 {start:165,title:'Why exactly one point?',text:'In vertex form the curve is <i>y</i> = −319/4 − (<i>x</i> − 9/2)². What must be true for the height to equal −319/4?',choices:['The squared term must be zero.','The squared term must be positive.','The squared term must be negative.'],long:true,correct:0,
 feedback:['Only x = 9/2 makes the square zero. That gives one point at this height.','Subtracting a positive number would put the curve below the line.','A real number squared cannot be negative.'],
 explain:'Any nonzero square lowers the height. The maximum is reached only at x = 9/2, because that is the only input that makes the square zero.',
 visual:r=>board('Check uniqueness',row('The curve','y = −319/4 − (x − 9/2)²')+row('The line','y = −319/4')+(r?eq('<mark>(x − 9/2)² = 0</mark>'):''),'What can you subtract without changing a number?')},
 {start:195,title:'When do two points become one?',graph:true,text:'Test each choice. Then move the line just below and just above the vertex. Explain how the direction the parabola opens affects the number of points.',explain:'At the maximum, the two intersections meet at one point.'},
 {start:220,title:'Return to the question',text:'Which value of <i>c</i> makes <i>y</i> = <i>c</i> intersect the parabola exactly once? Check the prediction you wrote down.',choices,correct:2,
 feedback:['This is below the vertex. The line crosses both sides of the parabola.','The points (0, −100) and (9, −100) both lie on this line.','This line passes through the vertex. Only x = 9/2 reaches that height.','This height lies above the maximum. It gives no intersection.'],
 explain:'The vertex is (4.5, −79.75). Choice C gives its height, −319/4. The other three heights give either two points or none.',
 visual:r=>board('Check your prediction',row('Vertex form','y = −(x − 4.5)² − 79.75')+row('Maximum height','−79.75')+(r?eq('<mark>C · −319/4</mark>'):''),'Which fraction is equal to the maximum height?')},
 {start:240,title:'Where is the new axis?',text:'Consider the parabola <i>y</i> = <i>x</i>² − 6<i>x</i> + 5 and the horizontal line <i>y</i> = <i>k</i>. What is the axis of symmetry of this parabola?',choices:['x = −3','x = 3','y = 5'],correct:1,
 feedback:['Try y = 5. The two x-values are 0 and 6. Their midpoint lies between them.','Halfway between zero and six is three.','That is a horizontal line. The axis of symmetry is vertical.'],
 explain:'Set y = 5 and solve x(x − 6) = 0. The midpoint of the two x-values gives x = 3.',
 visual:()=>board('Exit ticket · 1 of 3',row('At y = 5','x(x − 6) = 0')+eq('<mark>x = (0 + 6)/2 = 3</mark>'),'The axis passes through the vertex.')},
 {start:260,title:'Which height gives one point?',text:'Which value of <i>k</i> makes the horizontal line touch the new curve at just one point?',choices:['−4','3','5'],correct:0,
 feedback:['Substituting 3 gives 9 − 18 + 5 = −4, the minimum.','Three gives the position of the vertex. Substitute it into the equation to get the height.','The curve reaches five at both x = 0 and x = 6.'],
 explain:'The vertex is (3, −4). The curve opens upward, so y = −4 touches its lowest point.',
 visual:()=>board('Exit ticket · 2 of 3',row('At x = 3','y = 9 − 18 + 5')+eq('<mark>k = −4</mark>'),'The touching line is at the minimum.')},
 {start:280,title:'How many intersections are there?',text:'Set <i>k</i> = −3. How many points does the line share with the new parabola? Give their coordinates on paper if they exist.',choices:['None','One','Two'],correct:2,
 feedback:['The line is above the minimum of this upward-opening parabola. Test x = 2.','One point occurs only at the minimum. How high is the line compared with the vertex?','Both (2, −3) and (4, −3) lie on the curve and the line.'],
 explain:'At y = −3, the equation becomes (x − 3)² = 1. That gives x − 3 = ±1, or x = 2 and x = 4.',
 visual:()=>board('Exit ticket · 3 of 3',row('One unit above the minimum','(x − 3)² = 1')+eq('<mark>(2, −3) and (4, −3)</mark>'),'The curve rises on both sides of its minimum.')}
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
   if(done)sessionStorage.setItem('kjkportfolio.onepoint.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.onepoint.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
// Heights are exact multiples of a quarter, including the maximum.
let height=-100;
const maximum=-319/4, candidates=[-481/4,-100,-319/4,-9/2];
const display=n=>String(n).replace('-','−');
const plotX=n=>316+(n-4.5)*33, plotY=n=>47-2.54*n;
function graphInputs(){
 return `<div class="range"><label for="level">Line height <output id="value" for="level"></output></label>
 <input id="level" type="range" min="-125" max="0" step="0.25" value="${height}" aria-label="Height of the horizontal line">
 <div class="presets">${candidates.map((v,n)=>`<button type="button" data-t="${v}">${'ABCD'[n]} · ${choices[n]}</button>`).join('')}</div>
 <p id="trials" role="status"></p></div>`;
}
function graphBoard(){
 return '<figure class="board graph"><div class="legend"><span>−x² + 9x − 100</span><span>y = c</span></div><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(c,count){
 let grid='';
 for(const v of [0,-25,-50,-75,-100,-125]){
  grid+=`<path d="M69 ${plotY(v)}H566" stroke="${v===0?'#9bb9a6':'#47695e'}" stroke-width="2"/><text x="60" y="${plotY(v)+8}" text-anchor="end">${display(v)}</text>`;
 }
 for(const v of [0,4.5,9]){
  grid+=`<path d="M${plotX(v)} 47V379" stroke="${v===0?'#9bb9a6':'#608578'}" stroke-width="2" stroke-dasharray="${v===4.5?'6 7':'0'}"/><text x="${plotX(v)}" y="32" text-anchor="middle">${v}</text>`;
 }
 const d=count===2?Math.sqrt(maximum-c):0;
 const xs=count===2?[4.5-d,4.5+d]:count===1?[4.5]:[];
 const exact=xs.every(x=>Math.abs(x*100-Math.round(x*100))<1e-9);
 const summary=['No intersections','One intersection','Two intersections'][count];
 const desc=count===0?'The line is above the maximum.':count===1?'The line touches the vertex at (4.5, −79.75).':
   'The line crosses at x '+(exact?'= ':'≈ ')+xs.map(x=>display(Number(x.toFixed(2)))).join(' and ')+'.';
 const y=plotY(c);
 // Quadratic Bézier path for y = −(x − 4.5)² − 79.75 over the displayed range.
 return `<svg viewBox="0 0 592 409" role="img" aria-label="y = ${display(c)}. ${summary}. ${desc}" font-size="23" fill="#f6fbf4">
 ${grid}<text x="${plotX(0)-38}" y="32" font-style="italic">y</text><text x="572" y="52" font-style="italic">x</text>
 <path d="M${plotX(-2.5)} ${plotY(maximum-49)}Q316 ${plotY(maximum+49)} ${plotX(11.5)} ${plotY(maximum-49)}" stroke="#d6e9b5" stroke-width="5.2" fill="none"/>
 <path id="moving-line" d="M69 ${y}H566" fill="none" stroke="#ffcf87" stroke-width="4.5" stroke-dasharray="13 7"/>
 ${xs.map(x=>`<circle class="hit" cx="${plotX(x)}" cy="${y}" r="9.5" fill="#ffcf87" stroke="#112e2a" stroke-width="2.5"/>`).join('')}
 </svg><div class="graph-label"><strong id="comparison">y = ${display(c)} · ${summary}</strong>${desc}</div>`;
}
const countAt=v=>v<maximum?2:v===maximum?1:0;
function move(value,manual=false){
 const c=height=Math.min(0,Math.max(-125,Math.round(value*4)/4)), count=countAt(c);
 $('level').value=c;
 $('value').value='c = '+display(c);
 $('level').setAttribute('aria-valuetext',display(c));
 $('chart').innerHTML=chart(c,count);
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.t)===c)));
 if(manual)seen.add(count);
 const todo=[2,1,0].filter(n=>!seen.has(n));
 $('trials').textContent=todo.length?'Still to test · '+todo.map(n=>['no points','one point','two points'][n]).join(', '):'All three cases tested. Which height gave exactly one point?';
 ready('graph',!todo.length);
}
function enableGraph(){
 const level=$('level'),plot=$('chart');
 move(height);
 level.addEventListener('input',()=>{pause();move(level.valueAsNumber);});
 level.addEventListener('change',()=>{pause();move(level.valueAsNumber,true);});
 function apply(e,commit){
  const m=plot.querySelector('svg').getScreenCTM();
  if(!m)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
  const c=(47-p.y)/2.54;
  move(Math.abs(c-maximum)<1.6?maximum:c,commit);
 }
 plot.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||!e.target.closest('svg'))return;
  pause();plot.setPointerCapture(e.pointerId);apply(e,false);
 });
 plot.addEventListener('pointermove',e=>{if(plot.hasPointerCapture(e.pointerId))apply(e,false);});
 plot.addEventListener('pointerup',e=>{if(plot.hasPointerCapture(e.pointerId))apply(e,true);});
}

function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Find the axis','Find the minimum','Count the intersections'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/one-point-of-intersection/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Axis of symmetry','x = 3')+row('The minimum','k = −4')+eq('<mark>(2, −3) and (4, −3)</mark>'),'At y = −3, the line crosses the curve on both sides of the vertex.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('New parabola','y = x² − 6x + 5')+row('Horizontal line','y = k'),'Show your reasoning on paper. You can revise your answers before you see the results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/one-point-of-intersection/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Drag the horizontal line, use the slider or select a height. Find all three intersection counts.';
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
function graphAt(time){return time<203?-100:time<211?-79.75:-75;}
function tick(){
 const sec=Math.min(300,(performance.now()-at)/1000);
 if(!submitted && sec>=ticketStart){pause();seek(ticketStart,false,true);return;}
 if(sec===300){pause();seek(300,false,true);return;}
 if(sec>=(scenes[index+1]?.start||300)){seek(sec,false,true);return;}
 elapsed=sec;setClock();
 if(!shown&&revealAt(index,elapsed)&&index!==7)show(true);
 if(index===7&&t!==graphAt(elapsed))move(t=graphAt(elapsed));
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
function restart(){pause();setTicketSubmitted(false);first.clear();answers.clear();solved.clear();seen.clear();height=-100;ready('practice',false);ready('graph',false);t=0;seek(0,true);}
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
