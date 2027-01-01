(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=['y = 0.5 + 8.2x','y = 0.5 − 8.2x','y = 8.2 − 0.5x','y = 8.2 + 0.5x'];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const practice=[
 ['Which direction?','Read all seven points from left to right. Which sign should the slope have?',['Positive','Negative','Zero'],1,
 ['One pair rises. Compare the whole group.','The points tend to fall as x increases.','A zero slope would keep the same height.'],'Left end','(1, 8)','Right end','(11, 2)','Negative slope','The group falls from about 8 to about 2, despite a few increases.'],
 ['Which choices fall?','Read the number multiplying x with its sign. Which two lines have negative slopes?',['A and D','C and D','B and C'],2,
 ['Both of those coefficients are positive.','Check the sign just before 0.5x in D.','B has slope −8.2. C has slope −0.5.'],'A and B','0.5 + 8.2x &nbsp; / &nbsp; 0.5 − 8.2x','C and D','8.2 − 0.5x &nbsp; / &nbsp; 8.2 + 0.5x','B and C','A negative coefficient of x makes the height decrease as x increases.'],
 ['How steep?','Estimate the slope from (1, 8) to (11, 2). Divide the change in y by the change in x.',['−0.6','0.6','−6'],0,
 ['The rise is −6 and the run is 10.','The height fell. Check the sign of the numerator.','You found the drop. Now divide by the run.'],'Change in y','2 − 8 = −6','Change in x','11 − 1 = 10','−6 ÷ 10 = −0.6','This is a rough estimate. It tells us which slopes are plausible.'],
 ['What does B predict?','Use x = 1 in y = 0.5 − 8.2x. What is the predicted height?',['7.7','−7.7','−8.2'],1,
 ['Start at 0.5 and subtract 8.2.','That puts the line far below the point (1, 8).','Include the starting height of 0.5.'],'Choice B','y = 0.5 − 8.2x','Substitute 1','0.5 − 8.2(1)','−7.7','The point is at 8. The line is 15.7 units below it.'],
 ['What does C predict?','Now test y = 8.2 − 0.5x at the same input, x = 1.',['8.7','8.2','7.7'],2,
 ['Read the minus sign before 0.5x.','That is the intercept. Move one step right.','The prediction is 0.3 unit below the point.'],'Choice C','y = 8.2 − 0.5x','Substitute 1','8.2 − 0.5(1)','7.7','This line starts near 8 and falls by half a unit each step.'],
 ['How large is the gap?','At x = 8 the point is at 5. How far is it from the line y = 8.2 − 0.5x?',['0.8','4.2','5'],0,
 ['The point is 0.8 unit above the line.','That is the predicted height. Compare it with 5.','That is the observed height. Find the difference.'],'Predicted height','8.2 − 0.5(8) = 4.2','Observed height','5','5 − 4.2 = 0.8','A model can come close without passing through a point.']
];
const transfer='A new scatterplot contains (0, 2), (2, 5), (4, 7), (6, 11) and (8, 14).';
const exit=[
 ['Estimate the slope','What slope do you get from the endpoints?',['12','1.5','−1.5'],1,['The rise is 12. Divide by the run.','The points rise 12 units in a run of 8.','Read from left to right. The heights increase.'],'12 ÷ 8 = 1.5'],
 ['Choose an equation','Which line passes through the endpoints?',['y = 2 + 1.5x','y = 1.5 + 2x','y = 2 − 1.5x'],0,['Start at 2 and rise 1.5 per step.','Check the height at x = 0.','The line should rise as x increases.'],'y = 2 + 1.5x'],
 ['Check a prediction','Where does (4, 7) lie relative to the line through the endpoints?',['On the line','1 unit above','1 unit below'],2,['Substitute 4 in the equation and compare the result with 7.','The predicted height of 8 exceeds the observed height.','The model predicts 8. The point is one unit lower.'],'8 − 7 = 1']
];
const rawPlot='<svg viewBox="0 0 410 232" role="img" aria-label="Scatterplot with points near (1, 8), (2, 6.5), (4, 7), (6, 4), (8, 5), (9, 4) and (11, 2)." fill="#f9fbf0" font-size="16" font-family="sans-serif"><path d="M40.0 33V199" stroke="#4a675f"/><text x="40.0" y="220" text-anchor="middle">0</text><path d="M56.7 33V199" stroke="#4a675f"/><path d="M73.4 33V199" stroke="#4a675f"/><path d="M90.1 33V199" stroke="#4a675f"/><path d="M106.8 33V199" stroke="#4a675f"/><path d="M123.5 33V199" stroke="#4a675f"/><text x="123.5" y="220" text-anchor="middle">5</text><path d="M140.2 33V199" stroke="#4a675f"/><path d="M156.9 33V199" stroke="#4a675f"/><path d="M173.6 33V199" stroke="#4a675f"/><path d="M190.3 33V199" stroke="#4a675f"/><path d="M207.0 33V199" stroke="#4a675f"/><text x="207.0" y="220" text-anchor="middle">10</text><path d="M223.7 33V199" stroke="#4a675f"/><path d="M240.4 33V199" stroke="#4a675f"/><path d="M257.1 33V199" stroke="#4a675f"/><path d="M273.8 33V199" stroke="#4a675f"/><path d="M290.5 33V199" stroke="#4a675f"/><text x="290.5" y="220" text-anchor="middle">15</text><path d="M307.2 33V199" stroke="#4a675f"/><path d="M323.9 33V199" stroke="#4a675f"/><path d="M340.6 33V199" stroke="#4a675f"/><path d="M357.3 33V199" stroke="#4a675f"/><path d="M374.0 33V199" stroke="#4a675f"/><text x="374.0" y="220" text-anchor="middle">20</text><path d="M40 199.0H374" stroke="#4a675f"/><text x="29" y="205.0" text-anchor="end">-5</text><path d="M40 190.7H374" stroke="#4a675f"/><path d="M40 182.4H374" stroke="#4a675f"/><path d="M40 174.1H374" stroke="#4a675f"/><path d="M40 165.8H374" stroke="#4a675f"/><path d="M40 157.5H374" stroke="#4a675f"/><text x="29" y="163.5" text-anchor="end">0</text><path d="M40 149.2H374" stroke="#4a675f"/><path d="M40 140.9H374" stroke="#4a675f"/><path d="M40 132.6H374" stroke="#4a675f"/><path d="M40 124.3H374" stroke="#4a675f"/><path d="M40 116.0H374" stroke="#4a675f"/><text x="29" y="122.0" text-anchor="end">5</text><path d="M40 107.7H374" stroke="#4a675f"/><path d="M40 99.4H374" stroke="#4a675f"/><path d="M40 91.1H374" stroke="#4a675f"/><path d="M40 82.8H374" stroke="#4a675f"/><path d="M40 74.5H374" stroke="#4a675f"/><text x="29" y="80.5" text-anchor="end">10</text><path d="M40 66.19999999999999H374" stroke="#4a675f"/><path d="M40 57.900000000000006H374" stroke="#4a675f"/><path d="M40 49.599999999999994H374" stroke="#4a675f"/><path d="M40 41.30000000000001H374" stroke="#4a675f"/><path d="M40 33.0H374" stroke="#4a675f"/><text x="29" y="39.0" text-anchor="end">15</text><path d="M40 33V199M40 157.5H374" fill="none" stroke="#f9fbf0" stroke-width="2"/><text x="36" y="21" font-style="italic">y</text><text x="387" y="162.5" font-style="italic">x</text><circle cx="56.7" cy="91.1" r="5.7" fill="#dcedb8"/><circle cx="73.4" cy="103.55" r="5.7" fill="#dcedb8"/><circle cx="106.8" cy="99.4" r="5.7" fill="#dcedb8"/><circle cx="140.2" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="173.6" cy="116.0" r="5.7" fill="#dcedb8"/><circle cx="190.3" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="223.7" cy="140.9" r="5.7" fill="#dcedb8"/></svg>';
const promptText='The scatterplot shows the relationship between two variables, <i>x</i> and <i>y</i>. <strong>Which of the following equations is the most appropriate linear model for the data shown?</strong>';
const scenes=[
 {start:0,title:'Which line fits?',text:promptText,choices,long:true,predict:true,
 feedback:['Does the group rise steeply?','How far would this line fall in a single step?','How could you check both the slope and the intercept?','Does the sign match the trend?'],
 explain:'Record your prediction. Check the sign first, then compare how steep the lines are.',
 visual:()=>board('The scatterplot',rawPlot,'Read the whole group from left to right.')},

 ...practice.map(([title,text,choices,correct,feedback,l1,v1,l2,v2,result,explain],i)=>({
  start:[20,60,80,120,140,165][i],title,text,choices,correct,feedback,explain,
  visual:r=>board('Step '+(i+1)+' of 6',(i===0?rawPlot:row(l1,v1)+row(l2,v2))+(r?eq('<mark>'+result+'</mark>'):''),r?explain:'Try this step on paper before checking your answer.')
 })),
 {start:190,graph:true,title:'Which line stays close?',text:'Select A, B, C and D. Compare the vertical gaps. Then move one slider at a time to see what changes.'},
 {start:215,title:'Check your prediction',text:promptText,choices,long:true,correct:2,
 feedback:['A rises steeply.','B falls 8.2 units per step. The whole group falls only about 6 units in ten steps.','C follows the trend and stays near all seven points.','D rises. Recheck the sign of the slope.'],
 explain:'Choice C has a slope of −0.5 and an intercept of 8.2. Its predictions at x = 1, 8 and 11 are all within one unit of the data.',
 visual:r=>board('Check the fit',r?chart(8.2,-0.5):rawPlot,'How would you explain your choice to a classmate?')},
 ...exit.map(([title,prompt,choices,correct,feedback,result],i)=>({
  start:240+20*i,title,text:transfer+' '+prompt,choices,long:i>0,correct,feedback,explain:feedback[correct],
  visual:r=>board('Another scatterplot',row('Endpoints','(0, 2) &nbsp; (8, 14)')+row('Middle point','(4, 7)')+(r?eq('<mark>'+result+'</mark>'):''),r?feedback[correct]:'Use your model to check your work.')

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
   if(done)sessionStorage.setItem('kjkportfolio.linearmodel.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.linearmodel.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const models=[[0.5,8.2],[0.5,-8.2],[8.2,-0.5],[8.2,0.5]];
const points=[[1,8],[2,6.5],[4,7],[6,4],[8,5],[9,4],[11,2]];
const fmt=n=>String(+n.toFixed(2)).replace('-','−');
function graphInputs(){
 return '<div class="range"><label for="level">Slope (m) <output id="value" for="level"></output></label><input id="level" type="range" min="-8.2" max="8.2" step="0.1">'+
 '<label for="base">Intercept (b) <output id="height" for="base"></output></label><input id="base" type="range" min="0" max="10" step="0.1">'+
 '<div class="presets">'+choices.map((c,i)=>'<button type="button" data-t="'+i+'"><small>'+'ABCD'[i]+'</small>'+c+'</button>').join('')+'</div><p id="trials" role="status"></p></div>';
}
function graphBoard(){
 return '<figure class="board graph"><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(b,m){
 const X=x=>52+x*36, Y=y=>337-y*21, f=x=>b+m*x;
 const eqn='y = '+fmt(b)+(m<0?' − ':' + ')+fmt(Math.abs(m))+'x';
 const avg=points.reduce((sum,[x,y])=>sum+Math.abs(y-f(x)),0)/points.length;
 let svg=`<svg viewBox="0 0 530 422" role="img" aria-label="${eqn} over the seven original points. The vertical segments show the gaps." fill="#edf5e9" font-size="19">
 <defs><clipPath id="frame"><rect x="52" y="22" width="432" height="378"/></clipPath></defs>`;
 for(let x=0;x<=12;x++){
  svg+=`<path d="M${X(x)} 22V400" stroke="#49655e"/>`;
  if(x%2===0)svg+=`<text x="${X(x)}" y="361" text-anchor="middle">${x}</text>`;
 }
 for(let y=-3;y<=15;y++){
  svg+=`<path d="M52 ${Y(y)}H484" stroke="#49655e"/>`;
  if(y%3===0)svg+=`<text x="39" y="${Y(y)+6}" text-anchor="end">${fmt(y)}</text>`;
 }
 svg+='<path d="M52 22V400 M52 337H484" stroke="#dfeddd" stroke-width="2"/><text x="500" y="342">x</text><text x="46" y="15">y</text><g clip-path="url(#frame)">';
 points.forEach(([x,y])=>{svg+=`<path d="M${X(x)} ${Y(y)}V${Y(f(x))}" stroke="#ffcf84" stroke-width="4" stroke-dasharray="7 3"/>`;});
 svg+=`<path d="M52 ${Y(b)}L484 ${Y(f(12))}" stroke="#d8eeaa" stroke-width="5"/></g>`;
 for(const [x,y] of points)svg+=`<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#fff" stroke="#102e29" stroke-width="2"/>`;
 const outside=f(11)>15||f(11)<-3;
 return eq(eqn)+svg+'</svg><div class="graph-label"><strong>Average vertical gap · '+fmt(avg)+' units</strong>At x = 8, the point is at 5. The line predicts '+fmt(f(8))+'. '+(outside?'The line continues beyond the frame.':'Compare the gaps at both ends, too.')+'</div>';
}
function move(v,manual=false){
 t=v;
 if(v>=0){
  $('base').value=models[v][0];
  $('level').value=models[v][1];
 }
 const b=+$('base').value,m=+$('level').value;
 $('value').textContent=fmt(m);
 $('height').textContent=fmt(b);
 $('chart').innerHTML=chart(b,m);
 const match=models.findIndex(([a,s])=>a===b&&s===m);
 if(manual&&match>=0)seen.add(match);
 document.querySelectorAll('.presets button').forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',String(i===match));
  btn.querySelector('small').textContent='ABCD'[i]+(seen.has(i)?' ✓':'');
 });
 const left=models.map((_,i)=>seen.has(i)?'':'ABCD'[i]).filter(Boolean);
 $('trials').textContent=left.length?'Still to test · '+left.join(', '):'All four tested. Which line stayed closest?';
 ready('graph',seen.size===4);
}
function enableGraph(){
 ['level','base'].forEach(id=>$(id).addEventListener('input',()=>{pause();move(-1,true);}));
 move(t);
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Estimate the slope','Choose an equation','Check a prediction'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/choosing-a-linear-model/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Slope','12 ÷ 8 = 1.5')+row('Equation','y = 2 + 1.5x')+eq('<mark>8 − 7 = 1</mark>'),'The point at (4, 7) lies one unit below the line.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('Endpoints','(0, 2) &nbsp; (8, 14)')+row('Other points','(2, 5) &nbsp; (4, 7) &nbsp; (6, 11)'),'Show your work on paper. You can revise your answers before you see your results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/choosing-a-linear-model/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Try each equation with the buttons below. Move either slider to explore your own line.';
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
