---
layout: project-story
order: 0.9921875
wide: true
card_title: "Comparing Circle Areas"
card_description: "How does a change in radius affect the area of a circle? Students compare two radii, test their prediction on a graph and work backward from an area ratio."
title: "Comparing Circle Areas"
description: "Circle A has a radius of 3n. Circle B has a radius of 129n. Can we compare their areas without knowing n? I start with a prediction, then use a pair of circles and a graph to show where the square comes from."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Camtasia video"
asset: "comparing-circle-areas-cover.svg"
alt: "The circle area formula beside two circles with radii 3n and 129n, drawn schematically."
sample_url: "/projects/comparing-circle-areas/#start"
sample_label: "Start the Lesson"
lesson_url: "/comparing-circle-areas/"
permalink: /projects/comparing-circle-areas/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Comparing Circle Areas</h1>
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
    <p>By the end of this lesson, I can use the radii 3<i>n</i> and 129<i>n</i> to find how many times as large the area of circle B is as the area of circle A. I can explain why the ratio stays the same for any positive <i>n</i>.</p>
    {% include algebra/comparing-circle-areas.html %}
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can compare the radii in the order the question asks for.</li>
    <li>I can explain why the common factor <i>n</i> cancels.</li>
    <li>I can use <i>A</i> = π<i>r</i>² to compare two areas.</li>
    <li>I can read an area ratio from a graph and work backward to find the radius ratio.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test radius ratios of 2, 3 and 43.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>Circle A has a radius of 3<i>n</i> and circle B has a radius of 129<i>n</i>, where <i>n</i> is a positive constant. <strong>The area of circle B is how many times the area of circle A?</strong></p></div>
  <div class="system-choices"><span><b>A</b> 43</span><span><b>B</b> 86</span><span><b>C</b> 129</span><span><b>D</b> 1,849</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Comparing Circle Areas, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/comparing-circle-areas-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/comparing-circle-areas.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/comparing-circle-areas.mp4' | relative_url }}#t=0,240">Open the worked example</a>
  </video>
  <figcaption id="film-caption"><span>Camtasia video · 5 min · On-screen text only</span></figcaption>
  <p id="square-timing">The video pauses at 4:00 for guided practice. Watch the final minute after the exit ticket.</p>
  <div id="square-stop" role="status" hidden>
    <strong>Paused at 4:00.</strong> Check off Step 2 below, then <a href="#guide">work through the six steps</a>.
  </div>
  <details id="sq-chapters">
    <summary><strong>Video chapters</strong><span>Replay a step</span><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
    <ol aria-label="Jump to a point in the video">
      <li><button type="button" data-time="0" aria-controls="review-video"><span>0:00</span>Make a prediction</button></li>
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Compare B with A</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Cancel the common factor</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Double a radius</button></li>
      <li><button type="button" data-time="80" aria-controls="review-video"><span>1:20</span>Divide the two areas</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Square the radius ratio</button></li>
      <li><button type="button" data-time="120" aria-controls="review-video"><span>2:00</span>Check with n = 1</button></li>
      <li><button type="button" data-time="140" aria-controls="review-video"><span>2:20</span>Why might 86 look right?</button></li>
      <li><button type="button" data-time="165" aria-controls="review-video"><span>2:45</span>Read the graph</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Change both radii</button></li>
      <li><button type="button" data-time="215" aria-controls="review-video"><span>3:35</span>Check the prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>Circle A has a radius of 3<i>n</i> and circle B has a radius of 129<i>n</i>, where <i>n</i> is a positive constant. <strong>The area of circle B is how many times the area of circle A?</strong></p></div>
  <div class="system-choices"><span><b>A</b> 43</span><span><b>B</b> 86</span><span><b>C</b> 129</span><span><b>D</b> 1,849</span></div>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Compare the areas of two circles using their radii and explain why the result holds for every positive value of <i>n</i>.</p>
</div>

  {% include algebra/comparing-circle-areas.html %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>What does 43 tell us?</h3>
  <p>A student who chooses 43 has already done something useful. I ask them to point to what they compared. Their fingers trace two radii. Then I ask them to shade the part of each circle the question asks about.</p>
  <h3>Why start by doubling a radius?</h3>
  <p>With radii of 1 and 2, students can see both factors in π × 2 × 2. The jump from π to 4π gives them a reason to square 43 when they return to the original question.</p>
  <h3>What can the graph show?</h3>
  <p>I ask students to predict the second coordinate of each point before moving the slider. At (3, 9), they can trace the 3 back to a length comparison and the 9 to an area comparison. Then they test the much larger factor of 43.</p>
  <h3>Why change the value of <i>n</i>?</h3>
  <p>Changing <i>n</i> from 1 to 2 makes both circles larger. I ask which quantities changed and why the ratio stayed fixed. The two examples suggest a pattern. Canceling the common factor proves it for every positive <i>n</i>.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students work backward from the areas of two circular rugs. They find the radius ratio, the larger radius and the larger area. They can revise all three answers before checking their work.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Can students explain why the two factors of 43 appear? I listen for a connection between the radius in the diagram and each factor in π × <i>r</i> × <i>r</i>.</p>
  <p>If a student gives 50 feet for the larger radius, I ask, “What would the ratio of the areas be if the radius really grew by a factor of 25?”</p>
  <p><small>Production note · The current cut uses on-screen text. I’ll make the next edit in Camtasia.</small></p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">How many times as large is the area of circle B?</h3>
  <p>The radii are 3<i>n</i> and 129<i>n</i>. Try each step on paper before checking the calculation.</p><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Choose the order.</h3><p>How many times as large is B? Use A as the reference. Divide the radius of B by the radius of A. Expect a number greater than 1.</p></div><div class="square-math">129<i>n</i> ÷ (3<i>n</i>)</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Cancel the common factor.</h3><p>Both radii contain the same positive number. Since <i>n</i> cannot be zero, dividing it by itself gives 1.</p></div><div class="square-math">(129 ÷ 3) × (<i>n</i> ÷ <i>n</i>)<br>= 43 × 1 = 43</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Try a smaller example.</h3><p>The area formula uses the radius twice. Double a radius of 1 and see what happens to the area.</p></div><div class="square-math">π × 1² = π<br>π × 2² = 4π</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Compare the areas.</h3><p>Use the whole radius in each pair of parentheses. Divide the area of B by the area of A. Both areas contain π, so the factors of π cancel.</p></div><div class="square-math">π(129<i>n</i>)² ÷ [π(3<i>n</i>)²]<br>= (129<i>n</i>)² ÷ (3<i>n</i>)²</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Square the radius ratio.</h3><p>Dividing the two squares gives the same result as squaring the quotient. Use the radius ratio you found in Step 2.</p></div><div class="square-math">[129<i>n</i> ÷ (3<i>n</i>)]²<br>= 43 × 43 = 1,849</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check with ordinary numbers.</h3><p>Set <i>n</i> equal to 1. Calculate each area separately and divide. Does your answer agree with the ratio from Step 5?</p></div><div class="square-math">π × 129² = 16,641π<br>π × 3² = 9π<br>16,641π ÷ (9π) = 1,849</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>D. 1,849</strong>. The radius of B is 43 times the radius of A. Both factors in π × <i>r</i> × <i>r</i> grow by 43.</p><p>If you chose 86, compare 43 + 43 with 43 × 43. Which calculation matches the area formula?</p></div>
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
  <p>Test radius ratios of 2, 3 and 43. Predict each area ratio, then check your prediction on the graph.</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>A large circular rug has 25 times the area of a small circular rug. The small rug has a radius of 2 feet. What is the ratio of the larger radius to the smaller radius? Find the radius and area of the large rug. Show how you checked your answers.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Comparing-Circle-Areas-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Comparing-Circle-Areas-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>The area ratio is 25, so the radius ratio is the positive square root of 25. Since 5 × 5 = 25, the radius ratio is <strong>5</strong>.</p>
    <p>Multiply the small radius by 5. The large rug has a radius of <strong>10 feet</strong>.</p>
    <p>The large rug covers π × 10² = <strong>100π square feet</strong>. The small rug covers π × 2² = 4π square feet. Dividing gives 100π ÷ 4π = 25, as expected.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · Why can you divide by <i>n</i>?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Where do the two factors of the radius come from?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · How could you recover the radius ratio from an area ratio?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Comparing-Circle-Areas-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph comparing radius and area ratios.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Comparing-Circle-Areas-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Comparing-Circle-Areas-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a different pair of rugs.</p>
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
