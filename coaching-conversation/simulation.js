'use strict';
const $ = s=>document.querySelector(s);
const key='kjk.cedar.coaching.v1';
const fresh=()=>({stage:1,seen:[],order:[2,0,3,1],plan:[],note:[],answers:[],attempt:1,misses:0,tries:0});
let s=fresh(), saved=true, activeProfile=-1, dragFrom=null, play;
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const valid=(i,n=3)=>Number.isInteger(i)&&i>=0&&i<n;
const ready=(a,r)=>r.every((_,i)=>valid(a[i]));
const best=(a,r)=>r.every((x,i)=>a[i]===x.best);
const score=()=>test.filter((q,i)=>q.best===s.answers[i]).length;
const pass=()=>s.stage===10&&score()>=4;
function validSave(v){
 if(!v||!Number.isInteger(v.stage)||!valid(v.stage-1,10)||!Array.isArray(v.order)||v.order.length!==4||new Set(v.order).size!==4||!v.order.every(i=>valid(i,4)))return false;
 if(![v.seen,v.plan,v.note,v.answers].every(a=>Array.isArray(a)&&a.every(i=>i===null||valid(i))))return false;
 if(!Number.isInteger(v.attempt)||v.attempt<1||!valid(v.answers.length,6))return false;
 if(['setting','fact','start','reply'].some(k=>v[k]!==undefined&&!valid(v[k])))return false;
 if((v.drafted&&!ready(v.plan,plan))||(v.filed&&!best(v.note,note))||(v.stage===9&&v.answers.length>=5))return false;
 return (v.stage<=2||[0,1,2].every(x=>v.seen.includes(x)))&&(v.stage<=3||v.fact===1)&&(v.stage<=4||valid(v.setting))&&(v.stage<=5||valid(v.start))&&(v.stage<=6||valid(v.reply))&&(v.stage<=7||ready(v.plan,plan))&&(v.stage<=8||best(v.note,note))&&(v.stage<=9||ready(v.answers,test)&&v.date);
}
try{const prev=JSON.parse(localStorage.getItem(key));if(validSave(prev))s=prev;}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(s));saved=true}catch{saved=false}
 if($('#save'))$('#save').textContent=saved?'Progress saved in this browser.':'Progress is available only while this page stays open.'}
function btn(text,id,cls='primary',attrs=''){return `<button type="button" class="${cls}" data-action="${id}" ${attrs}>${text}</button>`}
const next=(text='Mark complete and continue')=>btn(text+' <span aria-hidden="true">→</span>','next');
const tag=t=>`<p class="eyebrow">${t}</p>`;
const art=(i,name='',cls='')=>`<span class="face f${i} ${cls}" ${name?'role="img" aria-label="'+esc(name)+'"':'aria-hidden="true"'}></span>`;
function callout(label,content,warn=false){return `<aside class="notice${warn?' warn':''}" tabindex="-1">${tag(label)}<p>${content}</p></aside>`}
function quote(i,name,msg){return `<div class="quote">${art(i)}<div>${tag(name)}<blockquote>${msg}</blockquote></div></div>`}
const heading=(title,lead='')=>`<h1 tabindex="-1" id="title">${title}</h1>${lead?'<p class="lead">'+lead+'</p>':''}`;
function options(list,act){
 return `<div class="options">${list.map((item,i)=>btn(`<span class="letter">${'ABC'[i]}</span><span>${item[0]}</span>`,act+'-'+i,'choice')).join('')}</div>`;
}
function log(full=false){
 return `<div class="record">${tag('Register 4 · This week')}<table><caption>${full?'Verified coverage and return times':'Lunch schedule and return log'}</caption><thead><tr><th scope="col">Shift</th><th scope="col">${full?'Relieved':'Due back'}</th><th scope="col">Returned</th>${full?'<th scope="col">Lunch</th>':''}</tr></thead><tbody>${records.map(([day,r,a])=>`<tr><th scope="row">${day}</th><td>${full?a:'12:30'}</td><td>${r}</td>${full?'<td>30 min</td>':''}</tr>`).join('')}</tbody></table><p class="small">All times are p.m. Alex’s scheduled lunch is noon to 12:30.</p></div>`;
}
function intro(){
 return `<div class="welcome"><div>${tag('AI-generated prototype &nbsp; / &nbsp; 10–15 minutes')}${heading('The Coaching <em>Conversation</em>','Three late returns. One frustrated coworker. What would you say to Alex?')}
 <p>You’re the new supervisor at Cedar Market, a fictional grocery store. Review the shift records, hear Alex’s side and agree on a plan you can check.</p>
 <div class="actions">${next('Start the simulation')}</div></div>
 <figure><img src="../assets/portfolio/coaching-conversation.webp" width="1672" height="941" alt="The front-end supervisor listens as Alex describes his shift in a private meeting."><figcaption>Wednesday afternoon &nbsp; · &nbsp; Cedar Market</figcaption></figure></div>
 <div class="brief"><div>${tag('Learning objective')}<p>By the end, you’ll be able to separate facts from assumptions, conduct a private coaching conversation and document who will do what by when.</p></div><div>${tag('How it works')}<p>Complete ten stages in order. Your decisions change Alex’s response. Earn a practice certificate by answering at least four of five questions correctly in a new situation. You can retry.</p></div></div>`;
}
function team(){
 return heading('Meet the team','Open all three profiles to see how the lunch schedule connects your roles.')+
 `<div class="profiles">${people.map(([name,role],i)=>btn(art(i)+`<span class="bio"><strong>${name}</strong><span>${role}</span><span class="read">${s.seen.includes(i)?'✓ Reviewed':'View profile →'}</span></span>`,'profile-'+i,'person',`aria-pressed="${i===activeProfile}"`)).join('')}</div>
 <div id="bio" aria-live="polite">${activeProfile<0?'<p class="small">Select a profile to begin.</p>':callout(people[activeProfile][0]+' · '+people[activeProfile][1],people[activeProfile][2])}</div>
 <div class="actions">${s.seen.length===3?next():'<span>'+s.seen.length+' of 3 profiles reviewed</span>'}</div>`
}
function facts(){
 return heading('What do you know for sure?','June’s break starts when Alex takes over her register. She says she waited on three days.')+
 `<div class="split">${log()}<div><h2>Which statement can you support?</h2>${s.fact===1?callout('Supported by the log',check[1][1])+next():options(check,'fact')+(valid(s.fact)?callout('Take another look',check[s.fact][1],true):'')}</div></div>`;
}
function prep(){
 if(s.ordered)return heading('Where will you start?','You’ve prepared your conversation. Decide how to approach Alex.')+
 `<div class="split"><div class="record">${tag('Your outline')}<ol>${orderText.map(t=>'<li>'+t+'</li>').join('')}</ol></div><div>${valid(s.setting)?callout('Your choice',where[s.setting][0])+quote(s.setting===1?1:3,'At the start of the meeting',where[s.setting][1])+next():options(where,'setting')}</div></div>`;
 return heading('Prepare to coach','Arrange the four parts of Cedar Market’s coaching routine. Drag a row, or use its up and down buttons.')+
 `<div class="split reverse"><div><ol class="sort">${s.order.map((k,i)=>`<li draggable="true" data-index="${i}"><span class="num">${i+1}</span><span>${orderText[k]}</span><span class="move">${btn('↑','up-'+i,'icon',`aria-label="Move ${orderText[k].slice(0,-1)} up" ${i===0?'disabled':''}`)}${btn('↓','down-'+i,'icon',`aria-label="Move ${orderText[k].slice(0,-1)} down" ${i===3?'disabled':''}`)}</span></li>`).join('')}</ol>${btn('Check the order','sequence')}</div>
 <div>${callout('Before you meet','Begin with something both people can verify. Give Alex a chance to explain before you agree on a solution.')}<div id="hint" role="status"></div></div></div>`;
}
function meeting(){
 const context=['You spoke at the register. Alex glances toward June.','You have coverage. You and Alex sit down in the office.','You sent the warning. Alex brings it to your meeting.'][s.setting];
 const follow=['You move to the office to finish the discussion. June has already heard the opening.','Alex is ready to hear why you asked to meet.','Alex wants to know whether you will reconsider the warning.'][s.setting];
 return heading('Your first words',context)+`<div class="split"><div>${s.setting===1?quote(1,'Alex','“You wanted to talk about my shift?”'):quote(3,'Alex',openReply[s.setting===0?0:1])}<p>${follow}</p><details><summary>Check the return log</summary>${log()}</details></div>
 <div>${valid(s.start)?callout('You said',opening[s.start][0])+quote(s.start===2?1:3,'Alex',opening[s.start][1])+callout('Coaching feedback',opening[s.start][2],s.start!==2)+next():options(opening,'start')}</div></div>`;
}
function choices6(){
 const opts=responses.map(a=>a.slice());
 opts[0][0]=s.setting===0?'“I should have spoken with you privately. Let’s check the handoff times together.”':s.setting===2?'“I’ll put the warning on hold. I should have checked the relief times with you first.”':s.start===2?'“I hear you. Can we look at the relief log together and see what got in the way?”':responses[0][0];
 if(s.setting===1&&s.start===2)opts[0][2]='You acknowledge Alex’s concern and invite him to check both sides of the handoff.';
 return opts;
}
function resistance(){
 const line=s.setting===0?'“Now everyone out there thinks I’m taking extra time. Are you going to set that straight?”':s.setting===2?'“Does the team think I’ve been taking extra time? Is that warning already on my record?”':s.start===2?'“I don’t want June thinking I’m taking extra time. Who was supposed to cover me?”':'“Is that what everyone thinks? I waited for relief every day.”';
 const opts=choices6();
 if(!valid(s.reply))return heading('How will you respond?','Alex looks uneasy. Choose the words you would actually use.')+`<div class="split"><div>${quote(3,'Alex',line)}<p>Earlier, you said ${opening[s.start][0]}</p></div><div>${options(opts,'reply')}</div></div>`;
 return heading('The missing half of the record','You check the relief log against the returns. Every lunch began late. Each one lasted exactly 30 minutes.')+`<div class="split"><div>${quote(s.reply===0?4:3,'Alex',opts[s.reply][1])}${callout('Your response',opts[s.reply][2],s.reply!==0)}</div><div>${log(true)}<details class="worked-example"><summary>How can both be true on Tuesday?</summary><p><strong>June waited 12 minutes.</strong> Alex was due back at 12:30 and returned at 12:42.</p><p><strong>Alex took 30 minutes.</strong> His relief arrived at 12:12. He returned at 12:42.</p><p>The delay began before Alex left for lunch. What could you change before noon tomorrow?</p></details><p>${s.setting===2?'You withdraw the unsupported warning and tell Alex you will correct the record. ':s.setting===0?'You apologize for raising a private matter at the register. ':''}Your next task is to make coverage reliable.</p>${next()}</div></div>`;
}
function fields(r,kind){
 return r.map((x,i)=>`<fieldset class="decisions"><legend>${x.label}</legend>${x.options.map((a,j)=>`<label class="radio"><input type="radio" id="${kind}${i}${j?'-'+j:''}" name="${kind}${i}" data-group="${kind}" data-row="${i}" value="${j}" ${s[kind][i]===j?'checked':''}><span>${a}</span></label>`).join('')}</fieldset>`).join('');
}
const planList=()=>`<ol>${plan.map((x,i)=>`<li>${x.options[s.plan[i]]}</li>`).join('')}</ol>`;
const goodStart=()=>s.start===2&&s.setting===1;
function ending(){
 if(!best(s.plan,plan))return ['The handoff is still uncertain','“I’m still not sure how we’ll know whether this works.”',3];
 if(s.reply!==0)return ['Coverage improves, trust needs work','“I know who to call now. I’m still worried people think I took extra time.”',1];
 if(!goodStart())return ['A second chance','“I appreciate you coming back to the facts. I’ll radio you if relief is late.”',4];
 return ['A shared commitment','“I’ll call at noon if I’m waiting. Let’s compare the times on Friday.”',4];
}
function actionPlan(){
 if(s.drafted){
 const [out,line,i]=ending();
 return heading(out)+`<div class="split"><div>${quote(i,'Alex',line)}${callout('What to try next',feedback(),!best(s.plan,plan))}</div><div class="record">${tag('Plan discussed')}${planList()}<div class="actions">${next('Document this plan')}${btn('Revise the plan','revise','plain')}</div></div></div>`;}
 return heading('Agree on a plan','The next shifts are Thursday and Friday. Decide how the two of you will prevent another delay and check the result.')+`<div class="split"><div>${quote(s.reply===0?4:1,'Alex',s.reply===0?'“I can radio you if I’m still waiting at noon. Can you make sure someone’s ready?”':'“What do you expect me to do if nobody comes?”')}<p>Only the supervisor can assign a backup. Alex stays with the register until relief arrives.</p></div><div>${fields(plan,'plan')}${btn('See how Alex responds','plancheck')}<p class="error" id="err" role="alert"></p></div></div>`;
}
function feedback(){
 const gaps=plan.filter((p,i)=>s.plan[i]!==p.best).map(x=>x.why);
 if(gaps.length)return gaps.join(' ');
 if(s.reply!==0)return 'The plan covers the shift. Reopen the conversation to acknowledge the effect of your words on Alex.';
 return goodStart()?'Keep the Friday appointment even if the next two handoffs go well.':'Acknowledge what you changed after checking the record. Keep the Friday appointment.';
}
function documentPlan(){
 if(s.filed)return heading('Review your coaching note','Wednesday · Cedar Market · Register 4')+`<div class="split"><div class="record">${tag('Record of discussion')}${note.map((x,i)=>'<p>'+x.options[s.note[i]]+'</p>').join('')}${planList()}</div><div>${callout('Accurate record','The note separates what happened from assumptions. The assessment uses a new case. Your practice choices do not affect the test score.')}${next('Begin the assessment')}</div></div>`;
 return heading('Document the conversation','Choose one statement for each part of the coaching note. Attach the plan you discussed, even if you would change it next time.')+`<div class="split"><div>${log(true)}<div class="record">${tag('Attached plan')}${planList()}</div></div><div>${fields(note,'note')}${btn('Check the note','notecheck')}<p class="error" role="alert" id="err"></p></div></div>`;
}
function assessment(){
 const n=s.answers.length,q=test[n];
 const choices=[0,1,2].map((_,i)=>(i+s.attempt-1)%3);
 return heading('A different handoff','At the end of the shift, Sam sends a stock count to the night desk. The desk needs it by 5 p.m. to release the crew.')+`<div class="split"><div>${quote(5,'Sam · Stock associate','“I thought I sent both counts on time.”')}<div class="record">${tag('Night desk · Received')}<p>Monday &nbsp; <strong>5:14 p.m.</strong><br>Tuesday &nbsp; <strong>5:11 p.m.</strong></p></div><p class="small">Answer all five questions. Each answer is final for this attempt. Four correct answers earn a practice certificate. Feedback follows the last question.</p></div>
 <form id="quiz">${tag(`Question ${n+1} of 5 &nbsp; / &nbsp; Attempt ${s.attempt}`)}<fieldset><legend>${q.q}</legend>${choices.map(i=>`<label class="radio"><input type="radio" name="answer" value="${i}" required>${q.options[i]}</label>`).join('')}</fieldset><button class="primary" type="submit">${n===4?'Submit assessment':'Submit answer'} →</button></form></div>`;
}
function report(){
 const passed=pass(),[out,line,i]=ending();
 return heading(passed?'Simulation complete':'Review and try again',passed?'You met the four-out-of-five target in a new situation. Your report and certificate are ready.':'You need four correct answers out of five. Review your feedback before trying the assessment again.')+
 `<div class="split result"><div><div class="score">${tag('Independent assessment')}<strong>${score()*20}%</strong><p>${score()} of 5 correct &nbsp; · &nbsp; Attempt ${s.attempt}</p></div>
 <h2>${out}</h2>${quote(i,'Alex',line)}<p>${feedback()}</p>
 <details><summary>Review your decisions and note</summary>${recap(8)}</details></div>
 <div class="record"><h2>Performance report</h2><p>Your report includes the conversation, plan and feedback for each answer.</p>
 <div class="actions">${btn('Download report (.txt)','report','secondary')}${btn('Print or save as PDF','print','plain')}</div>
 ${passed?`<hr><h2>Certificate of completion</h2><p>${esc(s.date)} · Practice prototype</p><label class="field" for="name">Name to display on your certificate</label><input type="text" id="name" maxlength="70" autocomplete="off" placeholder="Your name"><p class="small">The name stays on this screen and your PDF. It is never stored in your progress or sent to a server.</p>${btn('Download certificate (PDF)','certificate')}<p id="err" class="error" role="alert"></p>`:`<hr>${btn('Retry the assessment','retry')}<p class="small">Keeps your practice choices and starts a new attempt.</p>`}
 </div></div>
 <div class="review"><h2>Feedback on your answers</h2>${test.map((q,i)=>`<div class="answer"><p class="eyebrow">${i+1} · ${s.answers[i]===q.best?'Correct':'Review'} &nbsp; / &nbsp; ${q.skill}</p><p>${q.q}</p><p><strong>You chose</strong> &nbsp; ${q.options[s.answers[i]]}</p>${s.answers[i]!==q.best?'<p><strong>Better choice</strong> &nbsp; '+q.options[q.best]+'</p>':''}<p>${q.why}</p></div>`).join('')}</div>
 <div class="actions">${btn('Practice from the beginning','reset','secondary')}<a href="../projects/coaching-conversation/">Read the case study</a></div>`;
}
function recap(to){
 const arr=['You’re the supervisor at Cedar Market. Your goal is a fair conversation and a specific follow-up.',
 people.map(p=>p[0]+' · '+p[1]+'<br>'+p[2]).join('<br><br>'),
 log()+check[1][1],
 '<ol>'+orderText.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+(where[s.setting]?.[0]||''),
 valid(s.start)?opening[s.start].join('<br><br>'):'',
 valid(s.reply)?choices6()[s.reply].join('<br><br>')+log(true):'',
 s.drafted?planList()+feedback():'',
 s.filed?note.map((x,i)=>x.options[s.note[i]]).join(' '):'',
 s.stage===10?score()+' of 5 correct. See your performance report for feedback.':''];
 return arr.slice(0,to).map((v,i)=>`<h3>${i+1}. ${stages[i]}</h3><div>${v}</div>`).join('');
}
const screens=[intro,team,facts,prep,meeting,resistance,actionPlan,documentPlan,assessment,report];
const captionStarts=[[0,2.55,6.15],[0,1.55,4.32],[0,2.15],[0,4.47],[0,1.8,3.96],[0,2.9],[0,2.1],[0,1.84,5.4],[0,2.45,4.14],[0,2.35]];
function tools(){
 const pos=s.stage-1;
 const rows=cues[pos].match(/[^.!?]+[.!?]/g);
 return `<div class="toolbar"><div class="progressInfo">${btn('☰ &nbsp; Step '+s.stage+' of 10','progress','menu')}<span>${stages[pos]}</span></div>
 <div class="voice">${btn('Listen','listen','plain','aria-label="Listen to the introduction"')}${btn('CC','captions','cc','aria-label="Show or hide narration captions" aria-expanded="false" aria-controls="caption"')}</div></div>
 <div class="track" aria-hidden="true">${stages.map((_,i)=>'<span class="'+(i<pos||pos===9?'done':i===pos?'current':'')+'"></span>').join('')}</div>
 <div id="caption" hidden>${rows.map((t,i)=>`<span data-cue="${i}">${t.trim()}</span>`).join(' ')}</div>`;
}
function stopAudio(){if(play){play.pause();play=null}}
function render(focus=true){
 stopAudio();
 $('#tools').innerHTML=tools();
 $('#screen').innerHTML=screens[s.stage-1]();
 $('#bottom').innerHTML=`<div><span id="save"></span> ${s.stage>1&&s.stage<10?btn('Start over','reset','plain'):''}</div><a href="../projects/coaching-conversation/">About this AI-generated prototype</a>`;
 save();document.title='KjK · '+stages[s.stage-1]+' · The Coaching Conversation · Prototype';
 if(focus){window.scrollTo(0,0);$('#title').focus({preventScroll:true})}
}
function sound(){
 const trigger=$('[data-action=listen]');
 if(!play){
  const pos=s.stage-1;
  play=new Audio('voice/'+s.stage+'.mp3'); const clip=play;
  const tick=()=>{if(play!==clip)return;const idx=captionStarts[pos].filter(v=>v<=clip.currentTime).length-1;document.querySelectorAll('[data-cue]').forEach((e,i)=>e.classList.toggle('active',i===idx&&!clip.ended))};
  clip.ontimeupdate=tick;
  clip.onended=()=>{trigger.textContent='↻ Replay';trigger.setAttribute('aria-label','Replay the introduction');tick()};
 }
 if(!play.paused){play.pause();trigger.textContent='Resume';trigger.setAttribute('aria-label','Resume the introduction');return}
 captions(true);trigger.textContent='Ⅱ Pause';trigger.setAttribute('aria-label','Pause the introduction');
 play.play().catch(()=>{if(document.contains(trigger)){trigger.textContent='Listen';trigger.setAttribute('aria-label','Listen to the introduction');$('#status').textContent='Audio unavailable. The transcript is shown.'}});
}
function captions(on){$('#caption').hidden=!on;$('[data-action=captions]').setAttribute('aria-expanded',String(on))}
function popup(reset){
 const d=$('#dialog');if(play&&!play.paused)sound();
 $('#dialog-body').innerHTML=`<div class="dialog-top"><h2 id="dialog-title">${reset?'Start over?':'Your progress'}</h2>${btn('×','close','icon','aria-label="Close"')}</div>`+(reset?
 `<p>This clears the decisions, score and certificate access for this attempt in this browser. Save any downloads you want to keep first.</p><div class="actions">${btn('Keep my progress','close','secondary')}${btn('Clear and restart','confirm')}</div>`:
 `<p class="small">Open a completed step to review it. Your answers stay in place.</p><ol class="progress-list">${stages.map((label,i)=>`<li>${i<s.stage-1?`<details><summary>✓ &nbsp; ${i+1}. ${label}</summary>${recap(i+1).split('</h3>').pop()}</details>`:`<span class="${i===s.stage-1?'now':''}">${i+1}. ${label} &nbsp; · &nbsp; ${i===s.stage-1?'Current':'Locked'}</span>`}</li>`).join('')}</ol>${btn('Return to this step','close')}`);
 d.showModal();d.scrollTop=0;
}
function move(from,to){
 if(!valid(from,4)||!valid(to,4)||from===to)return;
 const id=s.order.splice(from,1)[0];s.order.splice(to,0,id);const scroll=window.scrollY;
 save();$('#screen').innerHTML=prep();window.scrollTo(0,scroll);
 $('[data-action="'+(to===0?'down':'up')+'-'+to+'"]').focus({preventScroll:true});
 $('#status').textContent=orderText[id]+' Moved to position '+(to+1);
}
function validateFields(kind){
 document.querySelectorAll('fieldset .error').forEach(x=>x.remove());
 const items=kind==='plan'?plan:note;
 const miss=items.findIndex((_,i)=>!valid(s[kind][i]));
 if(miss>=0){const f=$('#'+kind+miss);f.closest('fieldset').querySelector('legend').insertAdjacentHTML('afterend','<p class="error" role="alert">Select one action to continue.</p>');f.focus();return false}
 if(kind==='note'&&!best(s.note,note)){
  const j=note.findIndex((q,i)=>q.best!==s.note[i]);s.tries++;save();
  const f=$('#note'+j).closest('fieldset');f.querySelector('legend').insertAdjacentHTML('afterend','<p class="error" role="alert">'+note[j].why+'</p>');f.querySelector(':checked').focus();f.scrollIntoView({block:'center'});return false;
 }
 return true
}
function advance(){
 const ok=[true,s.seen.length===3,s.fact===1,s.ordered&&valid(s.setting),valid(s.start),valid(s.reply),s.drafted,s.filed][s.stage-1];
 if(ok){s.stage++;render()}
}
function selectChoice(key,i){
 if(!valid(i))return;
 s[key]=i;if(key==='fact'&&i!==1)s.misses++;
 render();
 if(key==='fact'&&i!==1){$('.warn').focus();$('.warn').scrollIntoView({block:'nearest'})}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;
 const [act,k]=el.dataset.action.split('-'),i=Number(k);
 switch(act){
 case 'next':advance();break;
 case 'profile':
  if(!s.seen.includes(i))s.seen.push(i);activeProfile=i;save();$('#screen').innerHTML=team();$('[data-action="profile-'+i+'"]').focus({preventScroll:true});$('#status').textContent=people[i][2];break;
 case 'fact':case 'setting':case 'start':case 'reply':selectChoice(act,i);break;
 case 'up':move(i,i-1);break;case 'down':move(i,i+1);break;
 case 'sequence':
  if(s.order.join('')!=='0123'){$('#hint').innerHTML=callout('Adjust the outline','First describe what happened, then explain its impact. Ask for Alex’s perspective before you decide on a plan.',true);$('#hint aside').focus();break}
  s.ordered=true;render();break;
 case 'plancheck':if(validateFields('plan')){s.drafted=true;render()}break;
 case 'revise':s.drafted=false;render();break;
 case 'notecheck':if(validateFields('note')){s.filed=true;render()}break;
 case 'progress':case 'reset':popup(act==='reset');break;
 case 'confirm':$('#dialog').close();s=fresh();activeProfile=-1;render();break;
 case 'close':$('#dialog').close();break;
 case 'listen':sound();break;
 case 'captions':captions($('#caption').hidden);break;
 case 'retry':if(s.stage===10&&!pass()){s.attempt++;s.answers=[];s.stage=9;delete s.date;render()}break;
 case 'report':downloadReport();break;
 case 'print':window.print();break;
 case 'certificate':if(pass())certificate();break
 }
});
document.addEventListener('change',e=>{
 const el=e.target;if(!el.dataset.group)return;
 const {group,row}=el.dataset;const n=el.value===''?null:Number(el.value);
 s[group][Number(row)]=n;save();el.closest('fieldset').querySelector('.error')?.remove();$('#err').textContent='';

});
document.addEventListener('submit',e=>{
 if(e.target.id!=='quiz')return;e.preventDefault();
 const i=Number(new FormData(e.target).get('answer'));if(!valid(i)||s.stage!==9)return;
 s.answers.push(i);
 if(s.answers.length===5){s.stage=10;s.date=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}
 render()
});
document.addEventListener('dragstart',e=>{const row=e.target.closest('[data-index]');if(row){dragFrom=Number(row.dataset.index);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(dragFrom))}});
document.addEventListener('dragover',e=>{const row=e.target.closest('[data-index]');if(row&&dragFrom!==null){e.preventDefault();row.classList.add('over')}});
document.addEventListener('dragleave',e=>e.target.closest('[data-index]')?.classList.remove('over'));
document.addEventListener('drop',e=>{const row=e.target.closest('[data-index]');if(row&&dragFrom!==null){e.preventDefault();row.classList.remove('over');move(dragFrom,Number(row.dataset.index));dragFrom=null}});
document.addEventListener('dragend',()=>{dragFrom=null;document.querySelectorAll('.over').forEach(e=>e.classList.remove('over'))});
let restoreDetails;
window.addEventListener('beforeprint',()=>{
 const d=$('.result details');if(d){restoreDetails=d.open;d.open=true}
});
window.addEventListener('afterprint',()=>{
 const d=$('.result details');if(d)d.open=!!restoreDetails;
});
render(false);
