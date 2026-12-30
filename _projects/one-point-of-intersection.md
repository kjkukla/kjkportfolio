---
layout: project-story
order: 0.96875
wide: true
card_title: "One Point of Intersection"
card_description: "When does a horizontal line meet a parabola just once? Students use two points at the same height to find the vertex, then move the line to check their reasoning."
title: "One Point of Intersection"
description: "A horizontal line passes through the parabola’s y-intercept. Does it meet the curve anywhere else? I use that question to help students find the vertex and explain why only one height gives exactly one intersection."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Instructional video"
asset: "one-point-of-intersection-cover.svg"
alt: "A horizontal line touches the downward-opening parabola at its highest point."
sample_url: "/projects/one-point-of-intersection/#start"
sample_label: "Start the Lesson"
lesson_url: "/one-point-of-intersection/"
permalink: /projects/one-point-of-intersection/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>One Point of Intersection</h1>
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
    <p>By the end of this lesson, I can find the value of <i>c</i> that makes the line <i>y</i> = <i>c</i> intersect the parabola <i>y</i> = −<i>x</i>² + 9<i>x</i> − 100 at exactly one point. I can use symmetry and the graph to explain why.</p>
    <figure class="sq-objective-graph">
    <svg viewBox="0 0 420 236" role="img" aria-label="A horizontal line crosses a downward-opening parabola twice. Arrows show that the line can move up or down.">
      <g fill="none" stroke="#cfdbca" stroke-width="1.3"><path d="M38 61H388M38 96H388M38 131H388M38 166H388M38 201H388M74 42V212M144 42V212M214 42V212M284 42V212M354 42V212"/></g>
      <path d="M74 207Q214 -109 354 207" fill="none" stroke="#195040" stroke-width="4"/>
      <path d="M38 128H387" stroke="#8f4e0d" stroke-width="3" stroke-dasharray="8 5"/>
      <g fill="#8f4e0d" stroke="#fff" stroke-width="2"><circle cx="115.005" cy="128" r="6.5"/><circle cx="312.995" cy="128" r="6.5"/></g>
      <path d="M371 87V169m-7-7 7 7 7-7m-14-68 7-7 7 7" stroke-width="2.8" fill="none" stroke="#8f4e0d"/>
      <g font-family="Georgia,serif" font-size="20"><text x="214" y="26" text-anchor="middle" fill="#15352f">y = −x² + 9x − 100</text><text x="43" y="115" fill="#824610" font-style="italic">y = c</text></g>
    </svg><figcaption>The line crosses the curve twice. <strong>Which way would you move the line to bring the two points together?</strong></figcaption></figure>
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can find two points on the parabola that have the same height.</li>
    <li>I can use the midpoint to find the axis of symmetry.</li>
    <li>I can explain which coordinate of the vertex gives the value of <i>c</i>.</li>
    <li>I can predict when a horizontal line meets the parabola twice, once or never.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test all three intersection counts on the graph.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>In the <i>xy</i>-plane, the graph of the equation <i>y</i> = −<i>x</i>² + 9<i>x</i> − 100 intersects the line <i>y</i> = <i>c</i> at exactly one point. <strong>What is the value of <i>c</i>?</strong></p></div>
  <div class="system-choices"><span aria-label="A −481/4"><b>A</b> −<em class="fraction"><i>481</i><i>4</i></em></span><span aria-label="B −100"><b>B</b> −100</span><span aria-label="C −319/4"><b>C</b> −<em class="fraction"><i>319</i><i>4</i></em></span><span aria-label="D −9/2"><b>D</b> −<em class="fraction"><i>9</i><i>2</i></em></span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="One Point of Intersection, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/one-point-of-intersection-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/one-point-of-intersection.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/one-point-of-intersection.mp4' | relative_url }}#t=0,240">Open the worked example</a>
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
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Test the line y = −100</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Find both crossings</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Find the axis of symmetry</button></li>
      <li><button type="button" data-time="80" aria-controls="review-video"><span>1:20</span>Substitute x = 9/2</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Read the height of the vertex</button></li>
      <li><button type="button" data-time="120" aria-controls="review-video"><span>2:00</span>Prove there is only one point</button></li>
      <li><button type="button" data-time="140" aria-controls="review-video"><span>2:20</span>Count the real solutions</button></li>
      <li><button type="button" data-time="165" aria-controls="review-video"><span>2:45</span>Move the horizontal line</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Compare the four choices</button></li>
      <li><button type="button" data-time="215" aria-controls="review-video"><span>3:35</span>Check the prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>In the <i>xy</i>-plane, the graph of the equation <i>y</i> = −<i>x</i>² + 9<i>x</i> − 100 intersects the line <i>y</i> = <i>c</i> at exactly one point. <strong>What is the value of <i>c</i>?</strong></p></div>
  <div class="system-choices"><span aria-label="A −481/4"><b>A</b> −<em class="fraction"><i>481</i><i>4</i></em></span><span aria-label="B −100"><b>B</b> −100</span><span aria-label="C −319/4"><b>C</b> −<em class="fraction"><i>319</i><i>4</i></em></span><span aria-label="D −9/2"><b>D</b> −<em class="fraction"><i>9</i><i>2</i></em></span></div>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Use symmetry to find the vertex and explain why its height gives exactly one intersection.</p>
</div>

  <p class="kicker">5-minute instructional video · On-screen text only</p>

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Why start with −100?</h3>
  <p>A student who picks −100 can point to an intersection at (0, −100). I ask, “How do we know that’s the only one?” Factoring gives us a second point at (9, −100). The student’s first idea has given us both points we need to find the vertex.</p>
  <h3>What does a fold in the graph tell us?</h3>
  <p>I ask students to imagine folding the graph so the two points coincide. The crease goes through the vertex at <i>x</i> = 4.5. Then I ask them to draw the line they just found. Drawing a vertical line makes it easier to see why we still need the height of the horizontal one.</p>
  <h3>How can students check the word “exactly”?</h3>
  <p>Students slide a horizontal line toward the vertex and watch the intersections approach each other. Then we look at the squared term. It can equal zero at just one input. That gives students an algebraic reason for what they see, even when two points look like one on a small screen.</p>
  <h3>Why turn the parabola around?</h3>
  <p>In the first problem, raising the line above the vertex leaves no intersections. On the exit ticket I use a parabola that opens upward. Raising the line above its vertex now creates two intersections. Students have to consider which way the curve opens.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students find the axis of symmetry of <i>y</i> = <i>x</i>² − 6<i>x</i> + 5, identify the height that gives one intersection and predict how many points lie on the line <i>y</i> = −3.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Can the student point to the vertex, name both coordinates and explain why the second one determines the horizontal line? Can they use the squared term to account for the single point?</p>
  <p>If a student answers 3 on the exit ticket, I’d ask them to sketch <i>x</i> = 3 and <i>y</i> = 3. Then I’d ask which line passes through the vertex and which direction the line in the question must run.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">At what height do two points become one?</h3>
  <p>Use <i>y</i> = −<i>x</i>² + 9<i>x</i> − 100. Sketch the parabola and a horizontal line. Try each step on paper before checking the calculation.</p><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Test the line y = −100.</h3><p>Start with choice B. Substituting zero for <i>x</i> gives the point (0, −100). To see if this is the only point, set the parabola’s height equal to −100.</p></div><div class="square-math">−x² + 9x − 100<br>= −100</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Find both crossings.</h3><p>Add 100 to both sides. Factor out <i>x</i>. A product is zero if either factor is zero. That gives us two points, (0, −100) and (9, −100), so we can rule out B.</p></div><div class="square-math">−x² + 9x = 0<br>x(9 − x) = 0<br>x = 0 or x = 9</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Find the axis of symmetry.</h3><p>Imagine folding the graph so the two points meet. The crease is halfway between them and passes through the vertex. We now know the horizontal position of the vertex. We still need its height.</p></div><div class="square-math">x = (0 + 9)/2<br>x = 9/2 = 4.5</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Substitute into the parabola.</h3><p>Replace each <i>x</i> with 9/2. Square the fraction before applying the minus sign. Use a common denominator of four so you can combine all three terms.</p></div><div class="square-math">y = −(9/2)² + 9(9/2) − 100<br>= −81/4 + 81/2 − 100<br>= (−81 + 162 − 400)/4</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Read the height.</h3><p>The numerator simplifies to −319. The vertex is (9/2, −319/4). Every point on the horizontal line has the same <i>y</i>-coordinate, so use the second coordinate for <i>c</i>.</p></div><div class="square-math">y = (81 − 400)/4<br>c = −319/4<br>c = −79.75</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Prove there is only one point.</h3><p>The square (<i>x</i> − 9/2)² expands to <i>x</i>² − 9<i>x</i> + 81/4. Subtracting that square from −319/4 gives the original equation. The height can equal −319/4 only when the square is zero.</p></div><div class="square-math">y = −319/4 − (x − 9/2)²<br>(x − 9/2)² = 0<br>x = 9/2</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>C. <i>c</i> = −319/4</strong>. The line touches the curve at (9/2, −319/4).</p><p>Choice A (−120.25) and choice B (−100) both lie below the maximum, so each gives two points. Choice D (−4.5) lies above the maximum, so it gives none.</p></div>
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
  <p>Move the line below, through and above the vertex. Find a height for each case and explain what happens to the two points as you raise the line.</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>Consider the parabola <i>y</i> = <i>x</i>² − 6<i>x</i> + 5 and the horizontal line <i>y</i> = <i>k</i>. What is the axis of symmetry? Which value of <i>k</i> gives exactly one intersection? How many intersections are there when <i>k</i> = −3?</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}One-Point-of-Intersection-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}One-Point-of-Intersection-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>Set <i>y</i> = 5. Then <i>x</i>(<i>x</i> − 6) = 0, so the curve reaches the same height at 0 and 6. The axis of symmetry is halfway between them at <strong><i>x</i> = 3</strong>.</p>
    <p>At <i>x</i> = 3, the height is 3² − 6(3) + 5 = −4. The graph opens upward. The line touches its minimum when <strong><i>k</i> = −4</strong>.</p>
    <p>Write the curve as <i>y</i> = (<i>x</i> − 3)² − 4. At <i>y</i> = −3, we get (<i>x</i> − 3)² = 1, so <i>x</i> = 3 ± 1. There are <strong>two intersections</strong>, (2, −3) and (4, −3).</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · How can two points help you rule out an answer?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Which coordinate gives the axis of symmetry? How do you find the other one?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · Why does a line just above the vertex give different results for the two parabolas?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}One-Point-of-Intersection-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph of the three intersection cases.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}One-Point-of-Intersection-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}One-Point-of-Intersection-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Check your reasoning with the worked answers, then move the line below the minimum.</p>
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
