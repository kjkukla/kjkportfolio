---
layout: project-story
order: 0.984375
wide: true
card_title: "Converting Square Units"
card_description: "Why does 1,760 appear twice when we convert square miles to square yards? Students count tiles, convert a town’s area and check their answer on a graph."
title: "Converting Square Units"
description: "A mile is 1,760 yards. How many square yards are in a square mile? I start with a grid students can count, then ask them to use the same reasoning to find the area of a town."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Instructional video"
asset: "converting-square-units-cover.svg"
alt: "A square mile with each edge labeled 1,760 yards beside the town’s area of 4.36 square miles."
sample_url: "/projects/converting-square-units/#start"
sample_label: "Start the Lesson"
lesson_url: "/converting-square-units/"
permalink: /projects/converting-square-units/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Converting Square Units</h1>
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
    <p>By the end of this lesson, I can convert 4.36 square miles to square yards. I can use a drawing to explain why the conversion factor for length appears twice.</p>
    <figure class="sq-objective-graph">
    <svg viewBox="0 0 420 236" role="img" aria-label="A one-mile edge beside a square measuring one mile across and one mile down. How many square yards cover the square?">
      <g stroke="#17483b" stroke-width="3" fill="none">
        <path d="M18 112H166M18 104V120M166 104V120"/>
        <rect x="246" y="38" width="148" height="148" fill="#dce9c8"/>
      </g>
      <g font-family="Georgia,serif" text-anchor="middle" fill="#15352f" font-size="21">
        <text x="92" y="94">1 mile</text><text x="92" y="147">1,760 yards</text>
        <text x="320" y="26">1 mile</text><text transform="translate(231 112) rotate(-90)">1 mile</text>
        <text x="320" y="122" font-size="32">? yd²</text>
        <text x="92" y="219">Length</text><text x="320" y="219">Area</text>
      </g>
    </svg>
    <figcaption>One mile tells us the length of an edge. <strong>How many one-yard squares would it take to cover the entire region?</strong></figcaption></figure>
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can show the difference between a yard and a square yard.</li>
    <li>I can explain what each factor of 1,760 counts.</li>
    <li>I can convert the town’s area and label my answer in square yards.</li>
    <li>I can use the graph to check my result against two nearby areas.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Compare 1, 4 and 4.36 square miles on the graph.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>A certain town has an area of 4.36 square miles. <strong>What is the area, in square yards, of this town?</strong> (1 mile = 1,760 yards)</p></div>
  <div class="system-choices"><span><b>A</b> 404</span><span><b>B</b> 7,674</span><span><b>C</b> 710,459</span><span><b>D</b> 13,505,536</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Converting Square Units, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/converting-square-units-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/converting-square-units.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/converting-square-units.mp4' | relative_url }}#t=0,240">Open the worked example</a>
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
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Draw one square mile</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Count rows and columns</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Convert both sides</button></li>
      <li><button type="button" data-time="80" aria-controls="review-video"><span>1:20</span>Find the area of one square mile</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Convert the town’s area</button></li>
      <li><button type="button" data-time="120" aria-controls="review-video"><span>2:00</span>Check the bounds</button></li>
      <li><button type="button" data-time="140" aria-controls="review-video"><span>2:20</span>Explain the 7,674 prediction</button></li>
      <li><button type="button" data-time="165" aria-controls="review-video"><span>2:45</span>Read the conversion graph</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Account for the 0.36</button></li>
      <li><button type="button" data-time="215" aria-controls="review-video"><span>3:35</span>Check the prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>A certain town has an area of 4.36 square miles. <strong>What is the area, in square yards, of this town?</strong> (1 mile = 1,760 yards)</p></div>
  <div class="system-choices"><span><b>A</b> 404</span><span><b>B</b> 7,674</span><span><b>C</b> 710,459</span><span><b>D</b> 13,505,536</span></div>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Convert 4.36 square miles to square yards and use a drawing to explain why the length conversion factor is squared.</p>
</div>

  <p class="kicker">5-minute instructional video · On-screen text only</p>

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Where does 7,674 come from?</h3>
  <p>A student who multiplies 4.36 by 1,760 gets 7,673.6. Rounding brings them straight to choice B. I ask them to leave the units on the page. One mile factor has become yards. What happened to the other one?</p>
  <h3>Why draw a smaller square?</h3>
  <p>Students can draw all nine tiles in a square three yards on a side. I ask them to point to the first three tiles, then to the three rows. When we return to a square mile, each 1,760 has a job. One counts tiles across and the other counts rows down.</p>
  <h3>Why is the graph a straight line?</h3>
  <p>Students see a square in the calculation and may expect a curve. I ask what changes as we move from one square mile to four. Each extra square mile adds the same 3,097,600 square yards. The graph lets students check their calculation and explain why the 4.36 stays unsquared.</p>
  <h3>Why change direction?</h3>
  <p>On the exit ticket, students convert a patio’s area to square feet. Then I give them the shaded area in square feet and ask how many square yards it covers. A student who has memorized “multiply twice” has to reconsider what the units mean.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students find the conversion factor, use it for the whole patio and reverse it for the shaded part. They can revise all three responses before checking their work.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Can the student point to both dimensions and explain why the town’s shape makes no difference? I listen for a distinction between the size of a unit and the number of those units we have.</p>
  <p>If a student says the shaded part covers 324 square yards, I ask, “Could the shade cover more than the entire 12-square-yard patio?” Then we group the 36 square feet into sets of nine.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Why does 1,760 appear twice?</h3>
  <p>Convert the town’s 4.36 square miles to square yards. Sketch each step on paper before checking the calculation.</p><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Draw one square mile.</h3><p>Draw a square. Label each side 1 mile. Trace one edge, then shade the inside. Which part of your drawing does the town’s area measure?</p></div><div class="square-math">1 mi × 1 mi = 1 mi²</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Count a smaller grid.</h3><p>Imagine a square 3 yards on each side. Tile it with squares measuring 1 yard on each side. Three tiles cover the first row. Three rows cover the square.</p></div><div class="square-math">3 yd × 3 yd = 9 yd²</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Convert each side.</h3><p>Return to the square mile. Write 1,760 yards along the top. What label belongs on the left edge? The length of that edge tells us how many one-yard rows will fit.</p></div><div class="square-math">Across · 1,760 yd<br>Down · 1,760 yd</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Find the area of one square mile.</h3><p>Multiply the number of tiles across by the number of rows. Each tile covers one square yard. That gives us a conversion we can use for any area measured in square miles.</p></div><div class="square-math">1,760 × 1,760<br>= 3,097,600<br>1 mi² = 3,097,600 yd²</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Convert the town’s area.</h3><p>The 4.36 already counts square miles, including a fraction of a square mile. Multiply it once by the number of square yards in each square mile. This works for a town of any shape.</p></div><div class="square-math">4.36 × 3,097,600<br>= 13,505,536 yd²</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check the size.</h3><p>The town covers more than 4 square miles and less than 5. Convert those two areas. Does your answer fall between them?</p></div><div class="square-math">4 mi² = 12,390,400 yd²<br>5 mi² = 15,488,000 yd²</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>D. 13,505,536 square yards.</strong> Each square mile contains 1,760 rows of 1,760 square yards each.</p><p>If you chose B, 4.36 × 1,760 gives 7,673.6. The units at that point are miles times yards. Convert the remaining mile factor before rounding.</p></div>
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
  <p>Test 1, 4 and 4.36 square miles. How many square yards does the last 0.36 square mile add?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>A patio covers 12 square yards. A tree shades 36 square feet of the patio. One yard equals 3 feet. How many square feet are in one square yard? How many square feet does the patio cover? How many square yards are in the shade?</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Converting-Square-Units-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Converting-Square-Units-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>A square yard measures 3 feet on each side. Three rows of three one-foot tiles cover <strong>9 square feet</strong>.</p>
    <p>Each of the 12 square yards contains 9 square feet. The patio covers 12 × 9 = <strong>108 square feet</strong>.</p>
    <p>Group the 36 shaded square feet into sets of 9. That gives 36 ÷ 9 = <strong>4 square yards</strong>. Check by multiplying 4 by 9 to get 36.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · How does one row differ from the whole square?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · What does each factor of 1,760 count?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · Why does 4.36 appear only once? How can you check your answer?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Converting-Square-Units-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a diagram of the square mile.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Converting-Square-Units-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Converting-Square-Units-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Check your reasoning, then find the area of the patio in sunlight.</p>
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
