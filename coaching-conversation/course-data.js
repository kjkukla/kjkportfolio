'use strict';
// All names, shift records and performance expectations are fictional.
const cues = [
  "You're the new supervisor at Cedar Market. Three times this week, Alex came back from lunch after twelve thirty. What would you say to him?",
  "Meet the people on shift. Open each profile to get their side of the story. You'll be making decisions as the supervisor.",
  "Look at the schedule and the return log. Which claim could you support if Alex asked you to show your evidence?",
  "Before you meet with Alex, put the four parts of your conversation in the order you'd use them. Then choose where to begin.",
  "It's time to speak with Alex. Choose your opening words carefully. You'll see how he responds before you decide what to say next.",
  "Alex has a concern about how the team sees him. Think about what he needs to hear from you before he'll talk about a solution.",
  "Agree on a plan for tomorrow. What will Alex do, what will you do, and when will you check whether it's working?",
  "Complete the coaching note. Keep the facts separate from what someone told you. Include what each person agreed to do next.",
  "Now try a different situation on your own. You'll make five decisions. You'll see feedback after you submit the last one.",
  "Review how your conversation turned out. Pick one sentence you'd like to use the next time you coach someone on your team."
];
const stages=['Welcome','Meet the team','Check the records','Prepare to coach','Open the conversation','Respond to resistance','Agree on a plan','Document the conversation','Independent assessment','Performance report'];
const people=[
 ['You','Front-end supervisor','You coordinate coverage at the registers. The next break starts when Alex returns. Only you can assign a backup cashier.'],
 ['Alex','Cashier · Register 4','“I’ve been here six months. We’ve been short at the registers this week. I stay with my customers until someone takes over.”'],
 ['June','Cashier · Register 5','“Alex covers me when he gets back. I had to wait for my break three times this week. Can you tell me when I can count on leaving?”']
];
const records=[['Monday','12:38','12:08'],['Tuesday','12:42','12:12'],['Wednesday','12:39','12:09']];
const orderText=['Describe a specific observation.','Explain its effect on the team.','Ask for Alex’s perspective and listen.','Agree on a next step and a review date.'];
const check=[
 ['Alex took more than 30 minutes for lunch on three days.','You have return times only. You need to know when the breaks began to calculate their length.'],
 ['Alex returned after the scheduled handoff on all three days.','The return times are 8, 12 and 9 minutes past the scheduled handoff. You still need to find out why.'],
 ['Alex chose to delay June’s break.','The log records times. It says nothing about anyone’s intentions.']
];
const where=[
 ['Talk at the register while June covers the line.','June can hear the exchange. Alex looks at her before he answers.'],
 ['Arrange coverage and invite Alex to the office.','You have time and privacy. Alex sits down and waits for you to speak.'],
 ['Send a written warning before you meet.','Alex arrives in the office with the warning in hand. He wants to know how you reached a conclusion.']
];
const opening=[
 ['“June has had to wait for you three times. How are you going to make it up to her?”','“Did June say that? I didn’t know she was upset with me.”','Naming June shifts the conversation to a coworker. Return to the pattern you can verify.'],
 ['“You’ve been taking long lunches. What’s going on?”','“Long lunches? Have you checked what time I actually left?”','You inferred the length of the break from a return time. Acknowledge that gap before you ask for details.'],
 ['“Your last three returns were after 12:30. The next break started late. Walk me through yesterday.”','“Yesterday I was still serving customers at noon. I had to wait for someone to cover my register.”','The time, impact and open question give Alex something specific to explain.']
];
const responses=[
 ['“I’m sorry I jumped ahead. Let’s check when you were relieved and when you returned.”','“I can show you the handoff log. Tuesday was the worst. Nobody got to my register until 12:12.”','You own the assumption and invite Alex to check the facts with you.'],
 ['“The schedule says 12:30. I need you back then, whatever happens.”','“Then who takes my register at noon? I can’t be in two places.”','A fixed return time leaves the late relief unresolved. You control the coverage assignment.'],
 ['“That sounds frustrating. Let’s leave it there and see if next week is better.”','“All right. Should I just keep waiting if nobody shows up tomorrow?”','You acknowledge a concern but leave Alex without a way to resolve it.']
];
const openReply=['“So you’re asking me here, in front of everyone?”','“I thought we were going to talk before you made a decision.”'];
const plan=[
 {label:'Before noon',best:1,options:['Alex finds someone to take the register when the line slows.','You confirm a relief cashier and a backup by 11:55.','You post the original schedule again at the start of the shift.'],why:'Only the supervisor can assign coverage. Confirm both names before the handoff.'},
 {label:'If relief has not arrived at noon',best:2,options:['Alex waits for a quiet moment, then mentions the delay after lunch.','Alex promises to be back by 12:30 even if coverage arrives late.','Alex radios you at noon. You send the backup and update June’s coverage.'],why:'The noon call lets you respond while there is still time to protect both breaks.'},
 {label:'Follow-up',best:0,options:['On Friday at 2 p.m., you and Alex compare Thursday’s and Friday’s start and return times.','You ask June to tell you if she has another concern.','You review Alex’s scheduled return time at the end of the month.'],why:'Set a time to review both ends of the handoff together. A return time alone can hide another delay.'}
];
const note=[
 {label:'Observed pattern and impact',best:2,options:['Alex was insensitive to others’ time.','The team complained that Alex always comes back late.','Returns were 12:38, 12:42 and 12:39. The next break started late on all three days.'],why:'Use the three times and the effect you can verify. Avoid judgments about intent.'},
 {label:'What the records establish',best:0,options:['The relief log shows coverage began 8, 12 and 9 minutes late. Each lunch lasted 30 minutes.','Alex took 29 extra minutes of lunch this week.','A coworker deliberately refused to cover Alex.'],why:'Subtract the handoff time from the return time on each day. The records do not establish anyone’s motive.'},
 {label:'Next steps',best:1,options:['Alex will solve the lunch issue on his own.','Attach the plan below with the actions and review arrangements discussed.','Close the issue without recording a follow-up.'],why:'A future reader should be able to tell exactly who agreed to do what.'}
];
const test=[
 {skill:'Use evidence',q:'What can you conclude from the two timestamps?',options:['Sam submitted both counts late.','The desk received both counts after 5. You still need the submission times.','The incoming team failed to refresh its screen.'],best:1,why:'Receipt time and submission time are two different events. The desk log establishes only receipt.'},
 {skill:'Protect privacy',q:'How will you begin?',options:['Ask Sam to explain the delay at the next team huddle.','Message the whole shift to find out who saw Sam leave.','Arrange five minutes with Sam in private and bring the receipt log.'],best:2,why:'A private discussion protects Sam’s dignity while keeping an accurate record available.'},
 {skill:'Invite an explanation',q:'Which opening gives Sam the most useful starting point?',options:['“The desk received two counts after 5. The night crew waited. Can you show me how you sent them?”','“We’ve had a couple of problems on your shift. Is something wrong?”','“The night crew thinks you left early. Was your count finished?”'],best:0,why:'Describe the observed times and the impact, then ask Sam to walk you through the handoff.'},
 {skill:'Update your conclusion',q:'Sam shows you submission receipts stamped 4:56 and 4:58. “Are you saying I didn’t do my job?”',options:['“I’m glad you finished. Please aim for 4:30 next time.”','“You sent both before 5. Let’s trace what happened between sending and receipt.”','“I’ll tell the night crew to be more patient with you.”'],best:1,why:'The receipts change what you know. Acknowledge them and investigate the delay between systems.'},
 {skill:'Plan and follow up',q:'A queue delayed both transfers. Which plan would you document?',options:['Sam will work faster. The supervisor will check next month.','The desk will monitor the queue and contact Sam if needed.','Sam confirms submission by 5. You check receipt at 5, call support for a missing count and review both logs together Friday.'],best:2,why:'The last plan assigns the check, escalation and review to specific people at specific times.'}
];
