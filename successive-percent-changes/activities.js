(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=['19','41','51','71'];
const graphIndex=7, firstExitIndex=9, ticketStart=240;
const solved=new Set(),seen=new Set();
function ready(id,value){
 const body=$('lesson');
 if(body.dataset[id]===String(value))return;
 body.dataset[id]=String(value);
 checklist.update();
}
const practice=[
 ['Where do we start?','Which number represents 100% before the decrease?',['60','85','50'],1,
 ['60% tells us the size of the decrease.','The decrease is measured against 85.','50% describes the later increase.'],'Known amount','85','Order','85 → b → a','85 is the whole','Read the sentence about b first. It gives the starting amount.'],
 ['How much remains?','Take 60% away from the whole. What percent remains?',['60%','160%','40%'],2,
 ['That is the share you remove.','That would be a 60% increase.','Four of every ten parts remain.'],'Start','100%','Take away','60%','40% remains','Subtract 60% from 100% to find what is left.'],
 ['What is b?','Find 40% of 85.',['34','51','25'],0,
 ['Four tenths of 85 is 34.','You found the amount removed.','Subtract 60% of 85. First work out what 60% of 85 is.'],'Starting amount','85','Share left','0.40 × 85','b = 34','Check the two parts. The 34 you kept and the 51 removed add to 85.'],
 ['Which amount is 100% now?','The number a is 50% greater than b. What is the increase measured against?',['85','34','51'],1,
 ['That was the whole before the first change.','The comparison is with b, which is now 34.','That was the amount removed.'],'Comparison','50% greater than b','Value of b','34','100% is 34','The phrase “greater than b” makes b the new whole.'],
 ['How much do you add?','What is half of the new whole?',['42.5','51','17'],2,
 ['That is half of 85. Use 34.','That includes the starting 34. Find only the increase.','Half of 34 is 17.'],'New whole','34','Increase','0.50 × 34','17','The increase is the extra amount you add to 34.'],
 ['What is a?','Add the increase to b. What is the final value?',['51','17','76.5'],0,
 ['You kept 34 and added 17.','That is just the increase.','The two percentages use different starting amounts.'],'Keep','34','Add','17','a = 51','Multiplying 34 by 1.50 gives the same total as adding 17.']
];
const transfer='A store discounts an $80 jacket by 25%. It then raises the sale price by 20%.';
const exit=[
 ['Find the sale price','How much does the jacket cost just after the discount?',['$20','$60','$55'],1,['That is the discount. Subtract it from $80.','You pay 75% of $80, or $60.','Find 25% of the price before subtracting.'],'$60'],
 ['Apply the increase','What is the final price?',['$72','$76','$48'],0,['Add 20% of $60, or $12, to $60.','Use the sale price for the 20% increase.','This is an increase. Add to the sale price.'],'$72'],
 ['Compare the prices','What is the overall change from the original price?',['5% decrease','10% increase','10% decrease'],2,['Use the dollar difference. The two changes have different bases.','The final price is below $80.','The $8 drop is 10% of the original $80.'],'10% decrease']
];
const rawPlot="<svg viewBox=\"0 0 410 166\" role=\"img\" aria-label=\"Start at 85. Decrease by 60% to get b. Increase b by 50% to get a.\" font-size=\"22\" fill=\"#f9fbf0\" text-anchor=\"middle\"><g stroke=\"#dcebbb\" stroke-width=\"2.8\" fill=\"none\"><path d=\"M80 90h82m-11 -9 11 9-11 9M247 90h82m-11 -9 11 9-11 9\"/></g><g fill=\"#2a5147\" stroke=\"#82a08f\"><circle cx=\"40\" cy=\"90\" r=\"33\"/><circle cx=\"205\" cy=\"90\" r=\"33\"/><circle cx=\"370\" cy=\"90\" r=\"33\"/></g><g font-size=\"34\" font-family=\"Georgia,serif\"><text x=\"40\" y=\"101\">85</text><text x=\"205\" y=\"101\" font-style=\"italic\">b</text><text x=\"370\" y=\"101\" font-style=\"italic\">a</text></g><g fill=\"#ffce8a\"><text x=\"122\" y=\"68\">−60%</text><text x=\"287\" y=\"68\">+50%</text></g></svg>";
const promptText="The number <i>a</i> is 50% greater than the number <i>b</i>. The number <i>b</i> is 60% less than 85. <strong>What is the value of <i>a</i>?</strong>";
const scenes=[
 {start:0,title:'Which amount comes first?',text:promptText,choices,predict:true,
 feedback:['Which amount did you take 60% of?','Which value represents the whole for the increase?','Could you find this number in two different ways?','How could you check both changes?'],
 explain:'Write down what each number represents as you work from 85 to b to a.',
 visual:()=>board('The two changes',rawPlot,'Start with the number you know.')},

 ...practice.map(([title,text,choices,correct,feedback,l1,v1,l2,v2,result,explain],i)=>({
  start:[20,40,60,100,120,140][i],title,text,choices,correct,feedback,explain,
  visual:r=>board('Step '+(i+1)+' of 6',(i===0?rawPlot:row(l1,v1)+row(l2,v2))+(r?eq('<mark>'+result+'</mark>'):''),r?explain:'Try this step on paper before checking your answer.')
 })),
 {start:190,graph:true,title:'Which bar changes?',text:'Test A, B, C and D. Compare A with B. Which amount stays the same when you change only the increase?'},
 {start:215,title:'Check your prediction',text:promptText,choices,correct:2,
 feedback:['Find 40% of the original amount first.','Add half of 34 to 34.','The 34 you kept plus the increase of 17 gives 51.','Check which amount you used for the increase.'],
 explain:'You removed 51, leaving 34. Increasing 34 by 50% also gives 51. Only the second calculation answers the question.',
 visual:r=>board('Check both changes',r?row('After the decrease','85 × 0.40 = 34')+row('After the increase','34 × 1.50 = 51'):rawPlot,'Why does 51 appear twice?')},
 ...exit.map(([title,prompt,choices,correct,feedback,result],i)=>({
  start:240+20*i,title,text:transfer+' '+prompt,choices,long:i>0,correct,feedback,explain:feedback[correct],
  visual:r=>board('The jacket',row('Original price','$80')+row('Price changes','−25% then +20%')+(r?eq('<mark>'+result+'</mark>'):''),r?feedback[correct]:'Explain your reasoning on paper.')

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
   if(done)sessionStorage.setItem('kjkportfolio.percentchanges.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.percentchanges.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const models=[[60,50],[60,100],[50,50],[20,25]];
const fmt=n=>String(+n.toFixed(5)).replace('-','−');
function graphInputs(){
 return '<div class="range"><label for="base">Decrease from 85 <output id="height" for="base"></output></label><input id="base" type="range" min="0" max="90" step="5" value="60">'+
 '<label for="level">Increase from b <output id="value" for="level"></output></label><input id="level" type="range" min="0" max="150" step="5" value="50">'+
 '<div class="presets">'+models.map(([d,g],i)=>'<button type="button" data-t="'+i+'"><small>'+'ABCD'[i]+'</small>−'+d+'%, +'+g+'%</button>').join('')+'</div><p id="trials" role="status"></p></div>';
}
function graphBoard(){
 return '<figure class="board graph"><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
function chart(decrease,increase){
 const b=85*(100-decrease)/100, a=b*(100+increase)/100;
 const net=(100-decrease)*(100+increase)/100-100;
 const outcome=net===0?'No overall change':fmt(Math.abs(net))+'% overall '+(net>0?'increase':'decrease');
 const unit=408/Math.max(85,a);
 const labels=['Original','After decrease · b','After increase · a'];
 const values=[85,b,a];
 let svg=`<svg viewBox="0 0 454 312" role="img" aria-label="Starting at 85, decrease by ${decrease}% to ${fmt(b)}, then increase by ${increase}% to ${fmt(a)}." font-size="24" fill="#fff">`;
 for(let i=0;i<3;i++){
  const y=32+99*i;
  svg+=`<text x="23" y="${y}">${labels[i]}</text><text text-anchor="end" x="431" y="${y}" fill="#d8eeaa">${fmt(values[i])}</text><rect x="23" y="${y+14}" width="408" height="32" fill="#34534b"/><rect class="amount" x="23" y="${y+14}" width="${(i?b:85)*unit}" height="32" fill="#d8eeaa"/>`;
  if(i===2)svg+=`<rect class="added" x="${23+b*unit}" y="${y+14}" width="${(a-b)*unit}" height="32" fill="#ffcf84"/>`;
 }
 svg+=`<path d="M${23+85*unit} 41v43m0 56v43m0 56v43" stroke="#fff" stroke-width="2" stroke-dasharray="5 6"/></svg>`;
 return svg+`<div class="graph-label"><strong>${outcome}</strong>Remove ${fmt(85-b)} from 85. Add ${fmt(a-b)} to ${fmt(b)}. The dashed marks show 85.</div>`;
}
function move(v,manual=false){
 t=v;
 if(v>=0){
  $('base').value=models[v][0];
  $('level').value=models[v][1];
 }
 const b=+$('base').value,m=+$('level').value;
 $('value').textContent=fmt(m)+'%';
 $('height').textContent=fmt(b)+'%';
 $('chart').innerHTML=chart(b,m);
 const match=models.findIndex(([a,s])=>a===b&&s===m);
 if(manual&&match>=0)seen.add(match);
 document.querySelectorAll('.presets button').forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',String(i===match));
  btn.querySelector('small').textContent='ABCD'[i]+(seen.has(i)?' ✓':'');
 });
 const left=models.map((_,i)=>seen.has(i)?'':'ABCD'[i]).filter(Boolean);
 $('trials').textContent=left.length?'Still to test · '+left.join(', '):'All four tested. Which pair brings you back to 85?';
 ready('graph',seen.size===4);
}
function enableGraph(){
 ['level','base'].forEach(id=>$(id).addEventListener('input',()=>{pause();move(-1,true);}));
 move(t);
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Sale price','Final price','Overall change'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/successive-percent-changes/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Sale price','$80 × 0.75 = $60')+row('Final price','$60 × 1.20 = $72')+eq('<mark>10% decrease</mark>'),'The $8 difference is 10% of the original $80.');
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
   ?board('Exit ticket · '+(index-8)+' of 3',row('Original price','$80')+row('Price changes','−25% then +20%'),'Show your work on paper. You can revise your answers before you see your results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/successive-percent-changes/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Try all four pairs below. Move either slider to explore your own changes.';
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
