---
layout: project-story
order: 0.9375
wide: true
card_title: "Interpreting Exponential Functions"
card_description: "What does the 5 in a restaurant’s staffing model tell us? Students test a prediction by changing the initial value and the growth factor one at a time."
title: "Interpreting Exponential Functions"
description: "Does the 5 in a restaurant’s staffing model tell us how many employees it gains each year? I ask students to test that idea on opening day and on the first anniversary, then use two sliders to see which number moves the starting point."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Instructional video"
asset: "interpreting-exponential-functions-cover.svg"
alt: "A restaurant staffing model and its rising exponential curve. The vertical intercept marks opening day."
sample_url: "/projects/interpreting-exponential-functions/#start"
sample_label: "Start the Lesson"
lesson_url: "/interpreting-exponential-functions/"
permalink: /projects/interpreting-exponential-functions/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Interpreting Exponential Functions</h1>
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
    <p>By the end of this lesson, I can explain what the 5 in <i>E</i>(<i>t</i>) = 5(1.8)<sup><i>t</i></sup> means for the restaurant. I can use the graph to show how the initial value and the annual growth factor affect the estimate.</p>
    <figure class="sq-objective-graph">
    <svg viewBox="0 0 420 236" role="img" aria-label="A restaurant on opening day. The equation is E of t equals five times 1.8 to the power t. What is E of zero?">
      <g stroke="#17483b" stroke-width="3" stroke-linejoin="round" fill="#fcfcf5">
        <path d="M34 87H186V187H34Z"/><path d="M56 187V108H96V187M113 108h53v46h-53z" fill="#dce9c8"/>
        <path d="M38 45H182L198 77H22Z" fill="#f7f6ea"/>
        <path d="M22 77H198" />
        <path d="M22 77l16-32h21L47 77a12.5 12.5 0 0 1-25 0M72 77l7-32h21L97 77a12.5 12.5 0 0 1-25 0M123 77l-3-32h21l7 32a12.5 12.5 0 0 1-25 0M173 77l-12-32h21l16 32a12.5 12.5 0 0 1-25 0" fill="#236552"/>
        <path d="M47 77a12.5 12.5 0 0 0 25 0M97 77a13 13 0 0 0 26 0M148 77a12.5 12.5 0 0 0 25 0M21 187H199"/>
      </g>
      <g font-family="Georgia,serif" text-anchor="middle" fill="#15352f">
        <text x="139" y="136" font-size="15">OPEN</text><text x="110" y="217" font-size="18">Opening day</text>
        <text x="310" y="89" font-size="25">E(t) = 5(1.8)<tspan dy="-11" font-size="17">t</tspan></text>
        <path d="M224 112H397" stroke="#9aad93"/><text x="310" y="160" font-size="30" fill="#864403">E(0) = ?</text>
      </g>
    </svg>
    <figcaption>The restaurant has just opened. <strong>How can we tell where a quantity started simply by looking at its equation?</strong></figcaption></figure>
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can explain why opening day corresponds to <i>t</i> = 0.</li>
    <li>I can evaluate <i>E</i>(0) and describe the answer in employees.</li>
    <li>I can use 1.8 to find the annual percent increase.</li>
    <li>I can predict which slider moves the vertical intercept and use the graph to check.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test the initial value and annual factor on the graph.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>The equation <i>E</i>(<i>t</i>) = 5(1.8)<sup><i>t</i></sup> gives the estimated number of employees at a restaurant, where <i>t</i> is the number of years since the restaurant opened. <strong>Which of the following is the best interpretation of the number 5 in this context?</strong></p></div>
  <div class="system-choices"><span><b>A</b> The estimated number of employees when the restaurant opened</span><span><b>B</b> The increase in the estimated number of employees per year</span><span><b>C</b> The number of years the restaurant has been open</span><span><b>D</b> The percent increase in the number of employees each year</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Interpreting Exponential Functions, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/interpreting-exponential-functions-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/interpreting-exponential-functions.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/interpreting-exponential-functions.mp4' | relative_url }}#t=0,240">Open the worked example</a>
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
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Identify opening day</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Substitute zero for t</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Evaluate the zero power</button></li>
      <li><button type="button" data-time="80" aria-controls="review-video"><span>1:20</span>Interpret the initial value</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Test the first-year increase</button></li>
      <li><button type="button" data-time="120" aria-controls="review-video"><span>2:00</span>Find the annual growth rate</button></li>
      <li><button type="button" data-time="140" aria-controls="review-video"><span>2:20</span>Compare the two increases</button></li>
      <li><button type="button" data-time="165" aria-controls="review-video"><span>2:45</span>Read the vertical intercept</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Change one number at a time</button></li>
      <li><button type="button" data-time="215" aria-controls="review-video"><span>3:35</span>Check the prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>The equation <i>E</i>(<i>t</i>) = 5(1.8)<sup><i>t</i></sup> gives the estimated number of employees at a restaurant, where <i>t</i> is the number of years since the restaurant opened. <strong>Which of the following is the best interpretation of the number 5 in this context?</strong></p></div>
  <div class="system-choices"><span><b>A</b> The estimated number of employees when the restaurant opened</span><span><b>B</b> The increase in the estimated number of employees per year</span><span><b>C</b> The number of years the restaurant has been open</span><span><b>D</b> The percent increase in the number of employees each year</span></div>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Interpret the initial value in context and use a graph to distinguish it from the annual growth factor.</p>
</div>

  <p class="kicker">5-minute instructional video · On-screen text only</p>

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Why ask about the 5?</h3>
  <p>“Five more employees a year” sounds plausible. A student who reads the equation that way makes a prediction we can test. If the restaurant starts with five people and hires five more, it should have ten after a year. The model gives nine. I ask the student to account for that difference.</p>
  <h3>Why start on opening day?</h3>
  <p>Students sometimes call opening day “year one.” I ask how many anniversaries the restaurant has celebrated. Once we agree that zero years have passed, we have a reason to evaluate <i>E</i>(0). Working backward from 1.8¹ shows why 1.8⁰ equals one.</p>
  <h3>What do the two sliders reveal?</h3>
  <p>I ask students to change the 5 to an 8 and watch the vertical intercept. Then they restore the original model and change 1.8 to 1.2. Both changes affect the first anniversary. Only one moves the point on opening day. Keeping the original curve in view makes that comparison easier.</p>
  <h3>Why switch from hiring to a camera?</h3>
  <p>The camera loses value each year. I want to see whether students can still identify the starting value when the curve falls. A factor of 0.75 also gives them a chance to distinguish the fraction retained from the fraction lost.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students use <i>V</i>(<i>t</i>) = 800(0.75)<sup><i>t</i></sup> to find the camera’s original value, annual percent decrease and value after two years. They can revise all three answers before checking their work.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Can the student explain why the 5 survives when <i>t</i> is zero? I listen for a connection between the zero exponent, the point (0, 5) and the people working on opening day.</p>
  <p>If a student gets $400 for the camera after two years, I’d ask, “At the start of the second year, what amount are you taking 25% of?” That tells me whether the student is subtracting $200 each year or applying the factor to the new value.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">What does the 5 represent?</h3>
  <p>The restaurant estimates its staff size with <i>E</i>(<i>t</i>) = 5(1.8)<sup><i>t</i></sup>. Try each step on paper before checking the calculation.</p><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Find the starting time.</h3><p>The variable <i>t</i> counts years since the restaurant opened. On opening day, no years have passed. The first anniversary comes one year later.</p></div><div class="square-math">Opening day<br>t = 0</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Substitute zero.</h3><p>Write zero in both places where you see <i>t</i>. The zero inside the parentheses tells us when to estimate the number of employees. The other zero is an exponent.</p></div><div class="square-math">E(t) = 5(1.8)<sup>t</sup><br>E(0) = 5(1.8)⁰</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Evaluate the power.</h3><p>Each time the exponent drops by one, divide by 1.8. To go from the first power to the zero power, divide 1.8 by itself. The exponent applies only to 1.8.</p></div><div class="square-math">1.8¹ = 1.8<br>1.8⁰ = 1.8 ÷ 1.8 = 1</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Interpret the result.</h3><p>Multiply the 5 by 1. The point (0, 5) gives the time in years and the estimated number of employees. The model puts five employees at the restaurant on opening day.</p></div><div class="square-math">E(0) = 5 × 1 = 5<br>(0, 5)</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Test the annual increase.</h3><p>If the restaurant added five employees a year, it would have ten after one year. Substitute 1 for <i>t</i> and compare the two estimates. The first increase is four employees.</p></div><div class="square-math">E(1) = 5 × 1.8 = 9<br>9 − 5 = 4</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Find the growth rate.</h3><p>Divide the new estimate by the starting value. The factor 1.8 includes the original 100% and an extra 80%. Check by dividing the increase of four by the original five.</p></div><div class="square-math">9 ÷ 5 = 1.8<br>1.8 − 1 = 0.8<br>4 ÷ 5 = 80%</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>A. The estimated number of employees when the restaurant opened.</strong> The 5 tells us the starting staff size. The variable <i>t</i> counts years, and the 1.8 tells us what to multiply by each year.</p><p>The next estimate is 9 × 1.8 = 16.2. A model can give a decimal estimate even though an actual head count is a whole number. The increases differ, but the growth rate stays at 80%.</p></div>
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
  <p>Change the initial value from 5 to 8. Restore the original model, then change the factor from 1.8 to 1.2. Which change moves the point at year zero?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>A camera’s estimated value in dollars is <i>V</i>(<i>t</i>) = 800(0.75)<sup><i>t</i></sup>, where <i>t</i> is the number of years since purchase. What was the original value? What percent of its value does the camera lose each year? How much is it worth after two years?</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Interpreting-Exponential-Functions-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Interpreting-Exponential-Functions-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>At purchase, zero years have passed. The model gives <i>V</i>(0) = 800(0.75)⁰ = 800 × 1 = <strong>$800</strong>.</p>
    <p>The camera keeps 75% of its value each year. It loses 100% − 75% = <strong>25%</strong>.</p>
    <p>After one year, the value is $800 × 0.75 = $600. After two years, it is $600 × 0.75 = <strong>$450</strong>. The second decrease applies to $600.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · Which value of <i>t</i> describes the start in each model?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Why does either factor give 1 at the start?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · How do the factors 1.8 and 0.75 tell you the percent change?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Interpreting-Exponential-Functions-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph of the restaurant model.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Interpreting-Exponential-Functions-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Interpreting-Exponential-Functions-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a different annual factor.</p>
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
