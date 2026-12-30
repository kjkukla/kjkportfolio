---
layout: project-story
order: 0.875
wide: true
card_title: "Systems of Linear Equations"
card_description: "One tank fills while another drains. When do they hold the same amount of water? Solve a system of equations and use the intersection to check both volumes."
title: "Systems of Linear Equations"
description: "One tank fills while another drains. When will they hold the same amount of water? I ask students to predict a time, write an equation for each tank and explain what both coordinates of the intersection mean."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Instructional video"
asset: "systems-of-linear-equations-cover.svg"
alt: "A rising line for tank A crosses a falling line for tank B on a graph of water volume over time."
sample_url: "/projects/systems-of-linear-equations/#start"
sample_label: "Start the Lesson"
lesson_url: "/systems-of-linear-equations/"
permalink: /projects/systems-of-linear-equations/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Systems of Linear Equations</h1>
  </div>
  <a id="sq-overview-link" class="text-link" href="#checklist">Lesson checklist</a>
</div>
<div id="start" tabindex="-1" hidden>
<div class="sq-opening">
  <section class="sq-instructions" aria-labelledby="student-instructions">
    <h2 class="kicker" id="student-instructions">Student Instructions</h2>
    <p>Take out a pencil and a sheet of paper. Read the learning objective and success criteria, then open the lesson checklist.</p>
    <ol>
      <li>Select <strong>Make a prediction</strong> to begin Step 1 of 9.</li>
      <li>Complete the activity and show your work on paper.</li>
      <li>Select <strong>Mark as complete</strong> to unlock the next step.</li>
      <li>Choose <strong>Continue</strong> or the highlighted step.</li>
    </ol>
    <p>You can revisit completed activities at any time. After Step 9, download your completion report and submit it to your instructor.</p>
  </section>
  <section hidden class="case-objective" aria-labelledby="objective" tabindex="-1">
    <h2 class="kicker" id="objective">Learning Objective</h2>
    <p>By the end of this lesson, I can write and solve a system of linear equations to find when two tanks hold the same amount of water. I can use the graph to explain what each coordinate of the intersection means.</p>
    <figure class="sq-objective-graph">
    <svg viewBox="0 0 420 236" role="img" aria-label="At the start, tank A has 12 liters and gains 4 per minute. Tank B has 42 liters and loses 2 per minute. Both tanks use the same scale.">
      <g fill="#15352f" font-family="Georgia,serif" text-anchor="middle" font-size="21">
        <text x="112" y="25">Tank A</text><text x="308" y="25">Tank B</text>
        <text x="112" y="222">+4 L/min</text><text x="308" y="222">−2 L/min</text>
      </g>
      <path d="M38 45V183H186V45M234 45V183H382V45" stroke="#17483b" stroke-width="3" fill="none"/>
      <path d="M42 149h140v30H42z" fill="#236552"/><path d="M238 74h140v105H238z" fill="#98500d"/>
      <g font-family="Georgia,serif" font-size="21" fill="#fff" text-anchor="middle"><text x="112" y="171">12 L</text><text x="308" y="171">42 L</text></g>
      <g fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M112 131V73m-11 11 11-11 11 11" stroke="#236552"/>
        <path d="M308 88v49m-11-11 11 11 11-11" stroke="#fff"/>
      </g>
    </svg>
    <figcaption>One tank fills while the other drains. <strong>How does the difference between their volumes change each minute?</strong></figcaption></figure>
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can identify the starting volume and the rate of change for each tank.</li>
    <li>I can write one equation for each tank using the same time variable.</li>
    <li>I can set the two expressions equal and solve for the time.</li>
    <li>I can check both equations and explain the intersection in minutes and liters.</li></ul>
  </section>
</div>

<nav id="sq-intro-nav" aria-label="Lesson introduction">
  <a id="sq-intro-back" class="text-link" href="#start">Back</a>
  <a id="sq-intro-next" class="button" href="#objective">Learning objective →</a>
</nav>
<details class="square-check" id="checklist" open>
    <summary>Lesson Checklist</summary>
    <p>Start with Step 1. Mark each activity complete to unlock the next one.</p>
    <progress id="square-progress" aria-label="Lesson checklist progress" max="9" value="0" hidden></progress>
    <ol id="square-tasks">
      <li>
        <label><input type="checkbox" disabled value="predict" aria-labelledby="task-predict"></label>
        <a id="task-predict" href="#prediction"><span>Make a prediction and explain your reasoning.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="watch" aria-labelledby="task-watch"></label>
        <a id="task-watch" href="#video"><span>Watch the video.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="guide" aria-labelledby="task-guide"></label>
        <a id="task-guide" href="#guide"><span>Work through the six steps of guided practice.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="practice" aria-labelledby="task-practice"></label>
        <a id="task-practice" href="{{ page.lesson_url | relative_url }}#practice"><span>Complete the interactive practice questions.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="graph" aria-labelledby="task-graph"></label>
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Compare the volumes at 3, 5 and 7 minutes.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="exit" aria-labelledby="task-exit"></label>
        <a id="task-exit" href="{{ page.lesson_url | relative_url }}#exit-ticket"><span>Complete the exit ticket independently.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="final" aria-labelledby="task-final"></label>
        <a id="task-final" href="#review-video"><span>Watch the final minute and check your answers.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="review" aria-labelledby="task-review"></label>
        <a id="task-review" href="#guided-review"><span>Review the guided practice.</span><span aria-hidden="true">→</span></a>
      </li>
      <li>
        <label><input type="checkbox" disabled value="downloads" aria-labelledby="task-downloads"></label>
        <a id="task-downloads" href="#resources"><span>Download the lesson notes and exit ticket.</span><span aria-hidden="true">→</span></a>
      </li>
    </ol>
    <div class="square-row"><span id="square-save">Check each box as you go.</span><button id="square-reset" type="button" hidden>Reset checklist</button></div>
</details>
</div>

<section hidden class="sq-prediction" aria-labelledby="prediction-heading">
  <div class="square-prompt" role="group" id="prediction" tabindex="-1" aria-labelledby="prediction-heading">
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>Tank A starts with 12 liters of water and fills at 4 liters per minute. Tank B starts with 42 liters and drains at 2 liters per minute. Both pumps start together. <strong>After how many minutes will the tanks hold the same amount of water?</strong></p></div>
  <div class="system-choices"><span><b>A</b> 3 min</span><span><b>B</b> 5 min</span><span><b>C</b> 7.5 min</span><span><b>D</b> 15 min</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Systems of Linear Equations, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/systems-of-linear-equations-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/systems-of-linear-equations.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/systems-of-linear-equations.mp4' | relative_url }}#t=0,240">Open the worked example</a>
  </video>
  <figcaption id="film-caption"><span>5 min · On-screen text only</span></figcaption>
  <p id="square-timing">Pause at 4:00 and work through the six steps below. Save the final minute for after the exit ticket.</p>
  <div id="square-stop" role="status" hidden>
    <strong>Paused at 4:00.</strong> Check off Step 2 below, then <a href="#guide">work through the six steps</a>.
  </div>
  <details id="sq-chapters">
    <summary><strong>Video chapters</strong><span>Replay a step</span><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
    <ol aria-label="Jump to a point in the video">
      <li><button type="button" data-time="0" aria-controls="review-video"><span>0:00</span>Make a prediction</button></li>
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Define the two variables</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Write the equation for tank A</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Write the equation for tank B</button></li>
      <li><button type="button" data-time="80" aria-controls="review-video"><span>1:20</span>Set the volumes equal</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Solve for the time</button></li>
      <li><button type="button" data-time="120" aria-controls="review-video"><span>2:00</span>Check both volumes</button></li>
      <li><button type="button" data-time="140" aria-controls="review-video"><span>2:20</span>Explain the changing gap</button></li>
      <li><button type="button" data-time="165" aria-controls="review-video"><span>2:45</span>Read the intersection</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Compare before and after</button></li>
      <li><button type="button" data-time="215" aria-controls="review-video"><span>3:35</span>Check the prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>Tank A starts with 12 liters of water and fills at 4 liters per minute. Tank B starts with 42 liters and drains at 2 liters per minute. Both pumps start together. <strong>After how many minutes will the tanks hold the same amount of water?</strong></p></div>
  <div class="system-choices"><span><b>A</b> 3 min</span><span><b>B</b> 5 min</span><span><b>C</b> 7.5 min</span><span><b>D</b> 15 min</span></div>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Solve a system of linear equations and interpret the intersection as a time and a shared volume.</p>
</div>

  <p class="kicker">5-minute instructional video · On-screen text only</p>

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Why start with two tanks?</h3>
  <p>A student who predicts 7.5 minutes has spotted the 30-liter difference and divided it by 4. I’d ask, “What happens to tank B while tank A fills?” Tracking just the first minute brings the second rate into the calculation.</p>
  <h3>Why use one clock?</h3>
  <p>Tank A holds 24 liters after 3 minutes. Tank B holds 24 liters after 9 minutes. Both statements are true, yet neither gives the solution. I ask students to put a finger on one time and read both volumes there. That single gesture explains why the same variable appears in both equations.</p>
  <h3>What does the graph add?</h3>
  <p>Students often stop when they find the time. I ask them to read the intersection in two directions. Looking down gives 5 minutes. Looking left gives 32 liters. Moving the time marker from 3 to 5 to 7 minutes lets them check which tank holds more on either side of the crossing.</p>
  <h3>Why change the direction of motion?</h3>
  <p>Both changes in the tank problem close the gap. On the exit ticket, two robots move in the same direction. A student who simply adds the two speeds will miss the catch-up time. I pause the video before the solution so students can decide which signs belong in their equations.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students model each robot’s position, find the time when the positions match and check where the robots meet. They can revise all three responses before seeing the worked answer.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Can the student explain why one tank has a negative slope while both robots have positive slopes? When they give an ordered pair, can they name the quantity and unit for each coordinate?</p>
  <p>If a student says the robots meet at 30 meters, I’d ask, “Where did R start?” The robot travels 30 meters from the 4-meter mark. Its position on the track is 34 meters.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">When do the volumes match?</h3>
  <p>Start with 12 liters in tank A and 42 liters in tank B. Tank A gains 4 liters each minute while B loses 2. Try each step on paper before checking the calculation.</p><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Define the variables.</h3><p>Both pumps start at the same time. Use one clock for both tanks. A point on either line tells you how much water is in that tank at a particular time.</p></div><div class="square-math">t = time in minutes<br>V = volume in liters</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Write an equation for tank A.</h3><p>Tank A starts with 12 liters. Each minute adds 4 liters. Multiply 4 by the number of minutes and add the starting volume.</p></div><div class="square-math">V = 12 + 4t</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Write an equation for tank B.</h3><p>Tank B starts with 42 liters. It loses 2 liters per minute. Check the sign by trying one minute. You should have 40 liters left.</p></div><div class="square-math">V = 42 − 2t<br>42 − 2(1) = 40</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Set the volumes equal.</h3><p>At the instant the tanks hold the same amount, both expressions give the same value of V. Substitute 12 + 4t for V in the equation for tank B.</p></div><div class="square-math">12 + 4t = 42 − 2t</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Solve for the time.</h3><p>Add 2t to both sides to collect the terms with t. Subtract 12 from both sides, then divide both sides by 6.</p></div><div class="square-math">12 + 6t = 42<br>6t = 30<br>t = 5</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check both tanks.</h3><p>Substitute 5 for t in each original equation. Do the two volumes agree? Write your solution as (time, volume).</p></div><div class="square-math">A · 12 + 4(5) = 32<br>B · 42 − 2(5) = 32<br>(5, 32)</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>B. 5 minutes</strong>. At that instant, each tank holds <strong>32 liters</strong>. The point (5, 32) lies on both lines.</p><p>The difference starts at 30 liters. Each minute, tank A gains 4 liters and tank B loses 2, closing the gap by 6 liters. It takes 30 ÷ 6 = 5 minutes to close it.</p></div>
</section>
<div hidden class="sq-local" data-activity="guide"></div>

<section id="practice" hidden class="square-practice" aria-labelledby="practice-heading">
  <h2 id="practice-heading" class="kicker">Interactive Practice</h2>
  <p>Try the six questions without looking at the worked example. After each answer, read the feedback. If a step still puzzles you, select <strong>Show explanation</strong> before moving on.</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#practice">Start the practice questions →</a>
</section>
<div hidden class="sq-local" data-activity="practice"></div>

<section id="graph" hidden class="square-practice" aria-labelledby="graph-heading">
  <h2 id="graph-heading" class="kicker">Interactive Graph</h2>
  <p>Compare the tanks at 3, 5 and 7 minutes. Which tank holds more before the crossing? What changes after it?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>Two robots start at the same time and move to the right along a straight track. Robot R starts at the 4-meter mark and travels at 5 m/s. Robot S starts at the 22-meter mark and travels at 2 m/s. When and where does R catch S?</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Systems-of-Linear-Equations-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Systems-of-Linear-Equations-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>Let <i>t</i> be time in seconds and <i>x</i> be position in meters. Both robots move right, so both rates are positive. The equations are <strong><i>x</i> = 4 + 5<i>t</i></strong> and <strong><i>x</i> = 22 + 2<i>t</i></strong>.</p>
    <p>Set the positions equal. From 4 + 5<i>t</i> = 22 + 2<i>t</i>, subtract 2<i>t</i> from both sides, then subtract 4. That gives 3<i>t</i> = 18, so <strong><i>t</i> = 6 seconds</strong>.</p>
    <p>Check both positions. Robot R reaches 4 + 5(6) = 34 meters. Robot S reaches 22 + 2(6) = 34 meters. The point <strong>(6, 34)</strong> means R catches S after 6 seconds at the 34-meter mark.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · Which number is the starting volume and which is the rate?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Why is one slope negative? Why set the volumes equal?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · How can you check that the same point lies on both lines?</li>
  </ul>
  <div class="actions">
    <a class="text-link" href="#guide">Revisit all six steps</a>
    <a class="text-link" href="#resources">Go to downloads →</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="review"></div>

<section id="resources" hidden class="square-resources" aria-labelledby="resources-heading" tabindex="-1">
  <h2 class="kicker" id="resources-heading">Resources</h2>
  <div class="square-downloads">
    <div>
      <h3><a download href="{{ page.lesson_url | relative_url }}Systems-of-Linear-Equations-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph comparing both models.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Systems-of-Linear-Equations-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Systems-of-Linear-Equations-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a change in the second robot’s speed.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
  </div>
  <button class="button" type="button" id="sq-finish" hidden>Finish lesson</button>

</section>
<div hidden class="sq-local" data-activity="downloads"></div>

<section class="sq-report" id="completion-report" hidden tabindex="-1" aria-labelledby="sq-report-title">
  <p class="kicker">9 of 9 activities complete</p>
  <h2 id="sq-report-title">Your completion report</h2>
  <p id="sq-completed-on"></p>
  <p>Enter your name, download the PDF and submit it to your instructor. The report lists all nine activities and your completion date. It doesn’t include your answers or score.</p>
  <form id="sq-report-form" autocomplete="off">
    <label for="sq-name">Student name</label>
    <input id="sq-name" type="text" required maxlength="100" dir="auto" autocomplete="off" aria-describedby="sq-private">
    <p id="sq-private">Your browser creates the PDF. The site doesn’t save your name or send the report.</p>
    <button class="button" type="submit" id="sq-download">Download completion report (PDF)</button>
    <p role="status" id="sq-report-status"></p>
  </form>
</section>

<script src="{{ page.lesson_url | relative_url }}checklist.js?v=9" defer></script>
<script src="{{ page.lesson_url | relative_url }}guide.js?v=9" defer></script>

<script src="{{ page.lesson_url | relative_url }}report.js?v=6" defer></script>
