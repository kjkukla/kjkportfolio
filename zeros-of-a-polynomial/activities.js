(() => {
'use strict';
const $ = id => document.getElementById(id);
const checklist = window.squareChecklist;
if (!checklist?.canOpen('practice')) return;

const eq = s => '<div class="eq">'+s+'</div>';
const row = (s,t) => '<div class="row"><small>'+s+'</small>'+eq(t)+'</div>';
const tag = s => '<div class="kicker">'+s+'</div>';
const board=(title,body,footer='')=>'<div class="board">'+tag(title)+'<div class="work">'+body+'</div>'+(footer?'<p class="caption">'+footer+'</p>':'')+'</div>';
const choices=["−4", "17", "25", "38"];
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
 ['Identify the input','In g(7 − w) = 0, which expression takes the place of x?',['0','7 − w','w'],1,
 ['Zero is the output. Read the expression inside the parentheses.','The entire expression inside g is the input.','Start with 7 and subtract w before applying g.'],'The original function','g(x) = x(x − 2)(x + 6)²','The condition','g(7 − w) = 0','x = 7 − w','Read g(7 − w) as the value of g at the input 7 − w.'],
 ['Find the first two zeros','Which inputs make x(x − 2) equal to zero?',['0 and −2','2 only','0 and 2'],2,
 ['Substitute −2. The second factor becomes −4.','Check the x in front. It is a factor, too.','At x = 0 the first factor is zero. At x = 2 the second is zero.'],'The first two factors','x(x − 2) = 0','Use either factor','x = 0 &nbsp; or &nbsp; x − 2 = 0','x = 0 or x = 2','A single zero factor makes the whole product zero.'],
 ['Read the square','How many distinct zeros does (x + 6)² contribute, and what are they?',['One, −6','One, 6','Two, −6 and 6'],0,
 ['Both copies of x + 6 vanish at −6.','Substitute 6. The expression inside the square becomes 12.','A square equals zero only when its base is zero. Try substituting 6.'],'The repeated factor','(x + 6)²','Two identical copies','(x + 6)(x + 6)','x = −6','The zero −6 has multiplicity two. Two copies give one distinct input.'],
 ['Solve for w','If 7 − w = x, which expression equals w?',['x − 7','7 − x','7 + x'],1,
 ['Subtracting 7 leaves −w. Change both signs to get w.','Add w to both sides, then subtract x.','Test x = 2. Does 7 − 9 give 2?'],'Start here','7 − w = x','Add w to both sides','7 = x + w','w = 7 − x','From 7 = x + w, subtract x from both sides.'],
 ['Check the sign','Which value of w makes the input 7 − w equal to −6?',['1','−13','13'],2,
 ['7 − 1 gives positive 6. The input must be negative.','Subtracting −13 gives 20. Try a positive value greater than 7.','7 − 13 = −6. That makes the squared factor zero.'],'The input −6','7 − w = −6','Subtract the input from 7','w = 7 − (−6)','w = 13','Subtracting a negative adds its opposite. Check by working backward.'],
 ['Add the distinct values','You have w = 7, 5 and 13. What is the sum of all possible values of w?',['25','38','−4'],0,
 ['Each different value belongs in the sum once.','You added 13 twice. Both copies come from the same input.','You added the zeros of g. Use the second row instead.'],'Zeros of g','0, &nbsp; 2, &nbsp; −6','Corresponding values of w','7, &nbsp; 5, &nbsp; 13','7 + 5 + 13 = 25','The squared factor contributes a single value to the sum.']
];
const transfer='Let h(x) = (x + 2)²(x − 3) and h(5 − t) = 0.';
const exit=[
 ['Find the new zeros','What are the distinct zeros of h?',['2 and −3','−2 and 3','0, −2 and 3'],1,
 ['Set x + 2 and x − 3 equal to zero, then solve each equation.','At −2 the square vanishes. At 3 the last factor vanishes.','Check h(0) = 4(−3) = −12. There is no separate factor of x.'],'−2 and 3'],
 ['Find the values of t','Which pair lists every possible value of t?',['7 and 2','3 and 8','−2 and 3'],0,
 ['Solving 5 − t = −2 and 5 − t = 3 gives 7 and 2.','Subtract each zero from 5. Adding it changes the sign of the input.','Those are the zeros of h. Each is a value of 5 − t.'],'7 and 2'],
 ['Add once each','What is the sum of all possible values of t?',['1','16','9'],2,
 ['You added the two inputs. Solve for t before adding.','Both copies of the squared factor give 7. Count it once.','There are two distinct values. Their sum is 7 + 2 = 9.'],'7 + 2 = 9']
];
const rawPlot="<svg viewBox=\"0 0 440 158\" role=\"img\" aria-label=\"g(x) = x(x − 2)(x + 6)². g(7 − w) = 0.\" font-size=\"34\" fill=\"#f9fbf0\" text-anchor=\"middle\" font-family=\"Georgia,serif\"><text x=\"220\" y=\"62\">g(x) = x(x − 2)(x + 6)²</text><text x=\"220\" y=\"126\" font-size=\"37\" fill=\"#ffd18b\">g(7 − w) = 0</text></svg>";
const promptText="The function <i>g</i> is defined by <i>g</i>(<i>x</i>) = <i>x</i>(<i>x</i> − 2)(<i>x</i> + 6)². The value of <i>g</i>(7 − <i>w</i>) is 0, where <i>w</i> is a constant. <strong>What is the sum of all possible values of <i>w</i>?</strong>";
const scenes=[
 {start:0,title:'Which sum would you choose?',text:promptText,choices,predict:true,
 feedback:['Which variable did you add?','How did you solve for w?','How did you treat the squared factor?','Did you use one value twice?'],
 explain:'Record your prediction, then test it after the six steps.',
 visual:()=>board('The question',rawPlot,'Which quantity belongs in the sum?')},
 ...practice.map(([title,text,choices,correct,feedback,l1,v1,l2,v2,result,explain],i)=>({
  start:[20,40,60,80,100,120][i],title,text,choices,correct,feedback,explain,long:i===1||i===2,
  visual:r=>board('Step '+(i+1)+' of 6',row(l1,v1)+row(l2,v2)+(r?eq('<mark>'+result+'</mark>'):''),r?explain:'Try this step on paper before checking your answer.')
 })),
 {start:190,graph:true,title:'Must the curve cross the axis?',text:'Move the slider or select each of the four test values. Compare 12 with 13. Which three values give a height of zero?'},
 {start:215,title:'Check your prediction',text:promptText,choices,correct:2,
 feedback:['You added the zeros of g. Which values of w give those inputs?','Using 7 + x gives 17. Solve 7 − w = x again.','The three zeros on the graph are at w = 5, 7 and 13.','The curve touches the axis at 13 just once. Count that value once.'],
 explain:'The three values of w are 5, 7 and 13. Their sum is 25.',
 visual:r=>board('Check the sum',r?row('Zeros of g','0, &nbsp; 2, &nbsp; −6')+row('Values of w','7 + 5 + 13 = 25'):rawPlot,'Why does the point at 13 count once?')},
 ...exit.map(([title,prompt,choices,correct,feedback,result],i)=>({
  start:240+20*i,title,text:transfer+' '+prompt,choices,long:i<2,correct,feedback,explain:feedback[correct],
  visual:r=>board('The new polynomial',row('The function','h(x) = (x + 2)²(x − 3)')+row('The condition','h(5 − t) = 0')+(r?eq('<mark>'+result+'</mark>'):''),r?feedback[correct]:'Show your work on paper.')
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
   if(done)sessionStorage.setItem('kjkportfolio.polynomialzeros.ticket.v1','done');
   else sessionStorage.removeItem('kjkportfolio.polynomialzeros.ticket.v1');
 }catch{ /* Learners can confirm a completed attempt on the case study page. */ }
}
function takingTicket(){return !submitted && exitSteps.includes(index);}
let elapsed=0,playing=false,at=0,t=0,index=0,shown=false,anim=null;
const values=[5,7,12,13];
let current=5;
const signed=n=>String(n).replace('-','−');
function graphInputs(){
 return '<div class="range"><label for="level">Test a value of w <output id="value" for="level"></output></label><input id="level" type="range" min="4" max="14" step="1" value="'+current+'">'+
 '<div class="presets">'+values.map((n,i)=>'<button type="button" data-t="'+i+'"><small>Test</small>w = '+n+'</button>').join('')+'</div><p id="trials" role="status"></p></div>';
}
function graphBoard(){
 return '<figure class="board graph"><div id="chart" aria-live="polite" aria-atomic="true"></div></figure>';
}
const plot="<svg viewBox=\"0 0 434 302\" role=\"img\" aria-label=\"The graph of g(7 − w) crosses the horizontal axis twice and touches it once.\" font-family=\"Georgia,serif\" font-size=\"20\" fill=\"#fffcf1\"><g stroke=\"#35594f\"><path d=\"M39 35V265\"/><path d=\"M76 35V265\"/><path d=\"M113 35V265\"/><path d=\"M150 35V265\"/><path d=\"M187 35V265\"/><path d=\"M224 35V265\"/><path d=\"M261 35V265\"/><path d=\"M298 35V265\"/><path d=\"M335 35V265\"/><path d=\"M372 35V265\"/><path d=\"M409 35V265\"/><path d=\"M32 246.0H415\"/><path d=\"M32 211.0H415\"/><path d=\"M32 176.0H415\"/><path d=\"M32 141.0H415\"/><path d=\"M32 106.0H415\"/><path d=\"M32 71.0H415\"/><path d=\"M32 36.0H415\"/></g><path d=\"M31 211H418l-7 -5m7 5l-7 5\" fill=\"none\" stroke=\"#fffcf1\" stroke-width=\"1.8\"/><text x=\"404\" y=\"238\" font-style=\"italic\">w</text><text x=\"115\" y=\"26\" font-size=\"22\" font-style=\"italic\">y = g(7 − w)</text><polyline points=\"39.00,40.90 40.48,51.31 41.96,61.38 43.44,71.11 44.92,80.50 46.40,89.57 47.88,98.32 49.36,106.76 50.84,114.89 52.32,122.71 53.80,130.24 55.28,137.47 56.76,144.41 58.24,151.08 59.72,157.47 61.20,163.58 62.68,169.44 64.16,175.03 65.64,180.36 67.12,185.45 68.60,190.29 70.08,194.89 71.56,199.26 73.04,203.40 74.52,207.31 76.00,211.00 77.48,214.48 78.96,217.74 80.44,220.81 81.92,223.67 83.40,226.33 84.88,228.81 86.36,231.09 87.84,233.20 89.32,235.12 90.80,236.88 92.28,238.46 93.76,239.88 95.24,241.14 96.72,242.25 98.20,243.20 99.68,244.00 101.16,244.67 102.64,245.19 104.12,245.58 105.60,245.84 107.08,245.97 108.56,245.98 110.04,245.86 111.52,245.64 113.00,245.30 114.48,244.85 115.96,244.31 117.44,243.66 118.92,242.91 120.40,242.07 121.88,241.15 123.36,240.13 124.84,239.04 126.32,237.86 127.80,236.61 129.28,235.29 130.76,233.90 132.24,232.45 133.72,230.93 135.20,229.35 136.68,227.72 138.16,226.03 139.64,224.30 141.12,222.51 142.60,220.69 144.08,218.82 145.56,216.91 147.04,214.97 148.52,213.00 150.00,211.00 151.48,208.97 152.96,206.92 154.44,204.84 155.92,202.75 157.40,200.64 158.88,198.51 160.36,196.38 161.84,194.23 163.32,192.08 164.80,189.93 166.28,187.77 167.76,185.61 169.24,183.45 170.72,181.30 172.20,179.16 173.68,177.02 175.16,174.90 176.64,172.78 178.12,170.68 179.60,168.60 181.08,166.54 182.56,164.49 184.04,162.47 185.52,160.47 187.00,158.50 188.48,156.55 189.96,154.64 191.44,152.75 192.92,150.89 194.40,149.07 195.88,147.28 197.36,145.53 198.84,143.81 200.32,142.13 201.80,140.49 203.28,138.90 204.76,137.34 206.24,135.83 207.72,134.36 209.20,132.94 210.68,131.56 212.16,130.24 213.64,128.95 215.12,127.72 216.60,126.54 218.08,125.41 219.56,124.33 221.04,123.30 222.52,122.32 224.00,121.40 225.48,120.53 226.96,119.72 228.44,118.96 229.92,118.25 231.40,117.60 232.88,117.01 234.36,116.47 235.84,115.99 237.32,115.57 238.80,115.20 240.28,114.89 241.76,114.64 243.24,114.44 244.72,114.30 246.20,114.22 247.68,114.19 249.16,114.23 250.64,114.32 252.12,114.46 253.60,114.66 255.08,114.92 256.56,115.23 258.04,115.60 259.52,116.02 261.00,116.50 262.48,117.03 263.96,117.61 265.44,118.25 266.92,118.94 268.40,119.68 269.88,120.47 271.36,121.31 272.84,122.20 274.32,123.14 275.80,124.12 277.28,125.15 278.76,126.23 280.24,127.35 281.72,128.51 283.20,129.71 284.68,130.96 286.16,132.25 287.64,133.57 289.12,134.93 290.60,136.33 292.08,137.76 293.56,139.22 295.04,140.72 296.52,142.25 298.00,143.80 299.48,145.38 300.96,146.99 302.44,148.62 303.92,150.27 305.40,151.94 306.88,153.63 308.36,155.34 309.84,157.06 311.32,158.79 312.80,160.54 314.28,162.29 315.76,164.05 317.24,165.81 318.72,167.58 320.20,169.35 321.68,171.11 323.16,172.87 324.64,174.62 326.12,176.37 327.60,178.10 329.08,179.82 330.56,181.52 332.04,183.20 333.52,184.86 335.00,186.50 336.48,188.11 337.96,189.69 339.44,191.24 340.92,192.75 342.40,194.23 343.88,195.66 345.36,197.05 346.84,198.40 348.32,199.69 349.80,200.93 351.28,202.12 352.76,203.24 354.24,204.31 355.72,205.30 357.20,206.23 358.68,207.09 360.16,207.87 361.64,208.58 363.12,209.20 364.60,209.73 366.08,210.18 367.56,210.53 369.04,210.79 370.52,210.95 372.00,211.00 373.48,210.95 374.96,210.78 376.44,210.50 377.92,210.10 379.40,209.58 380.88,208.93 382.36,208.15 383.84,207.23 385.32,206.18 386.80,204.98 388.28,203.63 389.76,202.14 391.24,200.49 392.72,198.67 394.20,196.70 395.68,194.55 397.16,192.23 398.64,189.74 400.12,187.06 401.60,184.19 403.08,181.13 404.56,177.88 406.04,174.43 407.52,170.77 409.00,166.90\" fill=\"none\" stroke=\"#d8edba\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"76\" cy=\"211\" r=\"6\" fill=\"#ffcf87\" stroke=\"#102e29\" stroke-width=\"1.6\"/><text x=\"76\" y=\"291\" text-anchor=\"middle\">5</text><circle cx=\"150\" cy=\"211\" r=\"6\" fill=\"#ffcf87\" stroke=\"#102e29\" stroke-width=\"1.6\"/><text x=\"150\" y=\"291\" text-anchor=\"middle\">7</text><circle cx=\"372\" cy=\"211\" r=\"6\" fill=\"#ffcf87\" stroke=\"#102e29\" stroke-width=\"1.6\"/><text x=\"372\" y=\"291\" text-anchor=\"middle\">13</text></svg>";
function chart(w){
 const x=7-w, y=x*(x-2)*(x+6)**2;
 const px=39+(w-4)*37, py=211-y*.70;
 const svg=plot.replace('</svg>','<path d="M'+px+' 38V267" stroke="#ffcf87" stroke-width="2" stroke-dasharray="6 4"/><circle cx="'+px+'" cy="'+py+'" r="10" fill="#ffcf87" stroke="#102e29" stroke-width="2"/></svg>');
 const desc=w===13?'The curve touches the axis and turns back. The squared factor is zero.':y===0?'The curve crosses the axis. The factor '+(w===5?'5 − w':'7 − w')+' is zero.':w===12?'The height is still positive. Move one unit to the right.':'The point is '+(y<0?'below':'above')+' the axis. No factor is zero.';
 return svg+'<div class="graph-label"><strong>w = '+w+' &nbsp; · &nbsp; g('+signed(x)+') = '+signed(y)+'</strong>Input 7 − '+w+' = '+signed(x)+'<br>'+desc+'</div>';
}
function move(v,manual=false){
 if(v>=0) $('level').value=values[v];
 current=Number($('level').value);
 t=values.indexOf(current);
 $('level').setAttribute('aria-valuetext',signed(current));
 $('value').textContent=signed(current);
 $('chart').innerHTML=chart(current);
 if(manual&&t>=0)seen.add(t);
 document.querySelectorAll('.presets button').forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',String(i===t));
  btn.querySelector('small').textContent=seen.has(i)?'Tested ✓':'Test';
 });
 const left=[0,1,2,3].filter(i=>!seen.has(i)).map(i=>values[i]);
 $('trials').textContent=left.length?'Still to test · '+left.join(', '):'All four tested. Which value makes the curve turn at height zero?';
 ready('graph',seen.size===4);
}
function enableGraph(){
 $('level').addEventListener('input',()=>{pause();move(-1,true);});
 move(t);
}


function summary(){
 let total=exitSteps.filter(i=>answers.get(i)===scenes[i].correct).length;
 const links=exitSteps.map((i,n)=>'<button class="review-item" data-review="'+i+'"><span>'+['Zeros of h','Values of t','Sum of the values'][n]+'</span><b>'+(answers.get(i)===scenes[i].correct?'Correct ✓':first.has(i)?'Try again →':'Try it →')+'</b></button>').join('');
 const message=total===3?'You answered all three questions correctly.':total+' of 3 correct so far. Select a question to revisit it.';
 return '<div class="reading">'+tag('Lesson summary')+'<h2 tabindex="-1">Your exit ticket</h2><p class="summary-note">'+message+'</p><div class="review-links">'+links+'</div><p class="ticket-review"><a href="../projects/zeros-of-a-polynomial/#guided-review">Review the guided practice</a></p></div>'+board('Check your reasoning',row('Zeros of h','−2, &nbsp; 3')+row('Values of t','7, &nbsp; 2')+eq('<mark>7 + 2 = 9</mark>'),'Both copies of x + 2 give the same value of t.');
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
 const choicesHTML=s.graph?graphInputs():'<div class="choices'+(s.long?' long':'')+'" role="group" aria-labelledby="question">'+s.choices.map((c,i)=>'<button type="button" data-a="'+i+'" aria-pressed="'+(a===i)+'" class="'+(a===i?(s.predict||independent?'chosen':i===s.correct?'correct':'retry'):'')+'">'+'<small>'+('ABCD'[i])+'</small>'+'<span>'+(s.choices===choices?pairs[i]:c.replace(/</g,'&lt;'))+'</span></button>').join('')+'</div>';
 let message=independent?(a==null?'Choose an answer to continue.':'Answer saved. You can change it before you see your results.'):feedback?s.explain:a!=null?givenFeedback(index,a):'';
 const reminder=index===8&&answers.has(0)?'<p class="recall">You predicted '+choices[answers.get(0)]+'.</p>':'';
 const position=index===0?'Prediction':index<=6?'Practice question '+index+' of 6':index===7?'Interactive graph':index===8?'Check your prediction':'Exit ticket '+(index-8)+' of 3';
 const step=tag(position+' <span>/</span> '+clock(s.start));
 const explainButton=s.graph||independent?'':'<button type="button" class="quiet reveal" data-show aria-expanded="'+feedback+'">'+(feedback?'Hide explanation':'Show explanation')+'</button>';
 const work=independent
   ?board('Exit ticket · '+(index-8)+' of 3',row('The new polynomial','h(x) = (x + 2)²(x − 3)')+row('The condition','h(5 − t) = 0'),'Show your work on paper. You can revise your answers before you see your results.')
   :s.graph?graphBoard():s.visual(feedback||a===s.correct);
 $('stage').innerHTML='<div class="reading">'+step+'<h2 id="question" tabindex="-1">'+s.title+'</h2><p>'+s.text+'</p>'+reminder+choicesHTML+'<div class="feedback'+(!independent&&!feedback&&a!=null&&!s.predict&&a!==s.correct?' caution':'')+'" role="status">'+message+'</div>'+explainButton+'</div>'+work;
 if(s.graph)enableGraph();
}
function label(){
 $('play').disabled=takingTicket();
 if(takingTicket()){
   $('play').textContent='Your turn';
   $('mode').innerHTML='Answer all three questions, then select <strong>See results</strong>. You can revise your answers. No minimum score is required. <a href="../projects/zeros-of-a-polynomial/#exit">Use paper or a fillable PDF instead</a>.';
   return;
 }
 $('play').innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> Pause lesson':elapsed===300?'<span aria-hidden="true">↻</span> Replay lesson':elapsed===0?'<span aria-hidden="true">▶</span> Play lesson':'<span aria-hidden="true">▶</span> Resume lesson';
 if(index===7){
   $('mode').textContent='Move the slider or use the four buttons. Test all four values before marking this step complete.';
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
