---
layout: project-story
order: 0.5
wide: true
card_title: "Translating a Line"
card_description: "If a line moves 3 units to the right, why do we subtract 3 inside its equation? Use a table and an interactive graph to track the x-intercept."
title: "Translating a Line"
description: "A table gives three points on line g. Where will the line cross the x-axis after it moves 3 units to the right? Follow one point, then check your answer with the equation."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Instructional video"
asset: "translating-a-line-cover.svg"
alt: "The crossing on line g moves three units right to line k."
sample_url: "/projects/translating-a-line/#start"
sample_label: "Start the Lesson"
lesson_url: "/translating-a-line/"
permalink: /projects/translating-a-line/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Translating a Line</h1>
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
    <p>By the end of this lesson, I can use a table to find the <i>x</i>-intercept of line <i>k</i> after translating line <i>g</i> three units to the right. I can justify my answer with a graph and an equation.</p>
    <figure class="sq-objective-graph">
    <svg viewBox="0 0 400 230" role="img" aria-label="Two parallel lines. A horizontal arrow connects two points at the same height, three units apart.">
    <path d="M20 150H380M175 12V217" stroke="#61756b" stroke-width="2"/>
    <path d="M55 210L235 30" stroke="#17483b" stroke-width="4"/>
    <path d="M163 210L343 30" stroke="#98500d" stroke-width="4" stroke-dasharray="9 5"/>
    <path d="M139 126H247m-12 -8 12 8-12 8" stroke="#17483b" stroke-width="3" fill="none"/>
    <circle cx="139" cy="126" r="6" fill="#17483b"/><circle cx="247" cy="126" r="6" fill="#98500d"/>
    <g font-family="Georgia,serif" font-size="22" fill="#15352f"><text x="363" y="174">x</text><text x="152" y="24">y</text><text x="237" y="27">g</text><text x="345" y="28">k</text><text x="195" y="112">+3</text></g>
    </svg>
    <figcaption>Follow (−1, 2) on <i>g</i> to (2, 2) on <i>k</i>. <strong>Which coordinate changes? What happens to the <i>x</i>-intercept?</strong></figcaption></figure>
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can calculate the slope from two rows and check it with the third.</li>
    <li>I can write the rule for <i>g</i> and find where its height is zero.</li>
    <li>I can move the intercept three units right and keep its height at zero.</li>
    <li>I can explain why the new rule uses <i>g</i>(<i>x</i> − 3).</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Compare shifts of 0, 1 and 3 units to the right.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>For line <i>g</i>, the table shows three values of <i>x</i> and their corresponding values of <i>y</i>. Line <i>k</i> is the result of translating line <i>g</i> right 3 units in the <i>xy</i>-plane. <strong>What is the <i>x</i>-intercept of line <i>k</i>?</strong></p></div>
  <table class="line-table" aria-label="Points on line g"><thead><tr><th scope="col"><i>x</i></th><th scope="col"><i>y</i></th></tr></thead><tbody><tr><td>−1</td><td>2</td></tr><tr><td>2</td><td>11</td></tr><tr><td>6</td><td>23</td></tr></tbody></table>
  <p class="square-reason">Before calculating, predict whether the new intercept is left of zero, at zero or right of zero. Write down your reason, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Translating a Line, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/translating-a-line-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/translating-a-line.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/translating-a-line.mp4' | relative_url }}#t=0,240">Open the worked example</a>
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
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Read the table</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Identify the intercept</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Find the slope</button></li>
      <li><button type="button" data-time="82" aria-controls="review-video"><span>1:22</span>Check the rate</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Find the equation of g</button></li>
      <li><button type="button" data-time="124" aria-controls="review-video"><span>2:04</span>Find the original crossing</button></li>
      <li><button type="button" data-time="148" aria-controls="review-video"><span>2:28</span>Move the crossing right</button></li>
      <li><button type="button" data-time="168" aria-controls="review-video"><span>2:48</span>Add the fractions</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Explain the minus sign</button></li>
      <li><button type="button" data-time="218" aria-controls="review-video"><span>3:38</span>Check your prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>For line <i>g</i>, the table shows three values of <i>x</i> and their corresponding values of <i>y</i>. Line <i>k</i> is the result of translating line <i>g</i> right 3 units in the <i>xy</i>-plane. <strong>What is the <i>x</i>-intercept of line <i>k</i>?</strong></p></div>
  <table class="line-table" aria-label="Points on line g"><thead><tr><th scope="col"><i>x</i></th><th scope="col"><i>y</i></th></tr></thead><tbody><tr><td>−1</td><td>2</td></tr><tr><td>2</td><td>11</td></tr><tr><td>6</td><td>23</td></tr></tbody></table>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Use the table to find the translated intercept and verify it with a graph and an equation.</p>
</div>

  <p class="kicker">5-minute instructional video · On-screen text only</p>

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Why start with a point?</h3>
  <p>“Move right” suggests addition. Yet the new equation contains a subtraction. Take (−1, 2) from the table. It moves to (2, 2). To recover the height at the new input 2, look back to the old input 2 − 3 = −1. That example gives the minus sign a purpose.</p>
  <h3>What makes the intercept useful?</h3>
  <p>A horizontal translation preserves height. The point where <i>g</i> crosses the <i>x</i>-axis moves along that axis. Students can find the crossing on <i>g</i>, move it right, then check the result using the rule for <i>k</i>. The equation <i>g</i>(<i>x</i>) = 3<i>x</i> + 5 puts the crossing at −5/3. Moving it right gives −5/3 + 3 = 4/3. The new equation, <i>k</i>(<i>x</i>) = 3<i>x</i> − 4, confirms that (4/3, 0) lies on the line.</p>
  <p>The graph doubles as a <strong>formative assessment</strong>. Students predict whether one unit will carry the crossing past zero, then move the line to test their reasoning.</p>
  <h3>Why use uneven intervals?</h3>
  <p>The changes in <i>y</i> are 9 and 12. Comparing those numbers alone can make the table look nonlinear. To reduce <strong>cognitive load</strong>, the guided example pairs each rise with its own run before introducing the equation. Both ratios give 3. Practice feedback distinguishes a reversed ratio from a subtraction error.</p>
  <h3>Why pause at four minutes?</h3>
  <p>The video pauses before revealing the exit ticket solution. Practice gives students feedback after each answer. The exit ticket removes that <strong>scaffolding</strong> until they submit all three answers. Changing the slope and the shift separately checks for <strong>transfer of learning</strong>. In the original problem, both numbers happen to be 3.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students translate <i>p</i>(<i>x</i>) = 2<i>x</i> + 6 four units right. They use a table to find the original equation, move the crossing and check the translated equation. They can answer online, on paper or in a fillable PDF.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Does the student set <i>y</i> equal to zero? Can they explain why the point moves right even though the input is <i>x</i> − 3? A useful follow-up is to ask how the answer would change if the line moved left.</p>
  <p>If a student gives −7 for the exit ticket intercept, I’d ask them to put a finger on −3 and move it four units right. Where did they land? Which direction would take them to −7?</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Where does the crossing go?</h3>
  <p>Write each step on paper before checking the algebra. Start with the points (−1, 2), (2, 11) and (6, 23) on line <i>g</i>.</p><ol>
    <li id="guide-slope" tabindex="-1"><div><h3>Find the slope.</h3><p>Read (−1, 2) and (2, 11). Subtract the first height from the second, then do the same for the inputs. Subtracting a negative adds 1.</p></div><div class="square-math">11 − 2 = 9<br>2 − (−1) = 3<br>m = 9/3 = 3</div></li>
    <li id="guide-check" tabindex="-1"><div><h3>Check the next two rows.</h3><p>The rise changes because the run changes. Each unit to the right still takes you up 3 units.</p></div><div class="square-math">23 − 11 = 12<br>6 − 2 = 4<br>m = 12/4 = 3</div></li>
    <li id="guide-rule" tabindex="-1"><div><h3>Write the equation of g.</h3><p>Substitute (−1, 2) into y = 3x + b. Add 3 to both sides. Check the last row by calculating 3(6) + 5.</p></div><div class="square-math">2 = 3(−1) + b<br>5 = b<br>g(x) = 3x + 5</div></li>
    <li id="guide-zero" tabindex="-1"><div><h3>Find the original crossing.</h3><p>The x-axis has height zero. Set y = 0, subtract 5 from both sides and divide by 3. Setting x = 0 would find the y-intercept.</p></div><div class="square-math">0 = 3x + 5<br>−5 = 3x<br>x = −5/3</div></li>
    <li id="guide-shift" tabindex="-1"><div><h3>Translate the point.</h3><p>Move (−5/3, 0) three units right. The height stays zero. Write 3 as 9/3 so both fractions count thirds.</p></div><div class="square-math">−5/3 + 3<br>= −5/3 + 9/3<br>= 4/3</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check with the new rule.</h3><p>At the new x, use the height from three units back. Distribute the 3 across both terms. Test the crossing by substituting 4/3.</p></div><div class="square-math">k(x) = g(x − 3)<br>= 3(x − 3) + 5<br>= 3x − 4<br>3(4/3) − 4 = 0</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The <i>x</i>-intercept is <strong>4/3</strong>, or <strong>(4/3, 0)</strong> as a point. It lies between 1 and 2. As a quick check, the original crossing was between −2 and −1. Moving both ends of that interval right by 3 puts the new crossing between 1 and 2.</p></div>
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
  <p>Will one unit be enough to move the intercept past zero? Compare shifts of 0, 1 and 3 units. Watch the point on the <i>x</i>-axis as you move the line.</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>Line <i>p</i> goes through the points below. Line <i>q</i> is the result of translating <i>p</i> right 4 units. Find the <i>x</i>-intercept of <i>q</i>.</p>
  <table aria-label="Points on p"><tbody><tr><th scope="row">x</th><td>0</td><td>2</td><td>5</td></tr><tr><th scope="row">y</th><td>6</td><td>10</td><td>16</td></tr></tbody></table>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Translating-a-Line-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Translating-a-Line-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>The slope is (10 − 6)/(2 − 0) = 2. The row (0, 6) gives the starting height, so <strong>p(x) = 2x + 6</strong>.</p>
    <p>Set 2x + 6 = 0 to find x = −3. Move the point right 4 units. Its new coordinate is −3 + 4 = 1, so the intercept is <strong>(1, 0)</strong>.</p>
    <p>Check with <strong>q(x) = 2(x − 4) + 6 = 2x − 2</strong>. Substituting 1 gives 2(1) − 2 = 0.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-slope">Steps 1–2</a> · Why do both intervals have the same slope?</li>
    <li><a href="#guide-rule">Steps 3–4</a> · Why set y equal to zero?</li>
    <li><a href="#guide-shift">Steps 5–6</a> · Why add 3 to the point but subtract 3 inside the rule?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Translating-a-Line-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps, and a graph of the two lines.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Translating-a-Line-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Translating-a-Line-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a shift to the left.</p>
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
