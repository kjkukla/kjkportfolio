---
layout: project-story
order: 0.9990234375
wide: true
card_title: "Points on a Line"
card_description: "Three answers put a point in exactly the same place. Which one keeps it on the line? Students move a slider, look for a counterexample and use substitution to prove their choice."
title: "Points on a Line"
description: "How can three choices land on the same point when only one works for every input? I ask students to move a point along a graph, then use algebra to explain what they see."
category: "Instructional design"
course: "High school algebra"
medium: "Camtasia video"
drive_id: "1gHc4o_rTSgkX9HSbm6DKqQ_ffe-G8ysv"
ticket_key: "kjkportfolio.pointsonaline.ticket.v1"
lesson_chapters:
  - [0, "Make a prediction"]
  - [20, "What does “each” mean?"]
  - [40, "Compare B and C at zero"]
  - [60, "Test the two points"]
  - [80, "Set x equal to r"]
  - [100, "Isolate the y term"]
  - [120, "Divide both terms by 9"]
  - [140, "Match the ordered pair"]
  - [165, "When three choices agree"]
  - [190, "Prove the rule by substitution"]
  - [215, "Revisit your prediction"]
  - [240, "Review the exit ticket"]
learning_objective: >-
  By the end of this lesson, I can identify an ordered pair that lies on a line for every real value of <i>r</i>. I can use a counterexample to rule out a choice and substitution to prove my answer.
asset: "points-on-a-line-cover.svg"
alt: "A line passes through (0, 3). The point (3, 0) lies below it. The equation is 7x + 9y = 27."
sample_url: "/projects/points-on-a-line/#start"
sample_label: "Start the Lesson"
lesson_url: "/points-on-a-line/"
permalink: /projects/points-on-a-line/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Points on a Line</h1>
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
    <p>{{ page.learning_objective }}</p>
    {% include algebra/points-on-a-line.html %}
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can tell which coordinate <i>r</i> represents by its position in a pair.</li>
    <li>I can find one value that rules out an incorrect choice.</li>
    <li>I can solve for the missing coordinate and write the pair in order.</li>
    <li>I can explain why the terms containing <i>r</i> cancel for every input.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test all four choices on the graph.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>For each real number <i>r</i>, <strong>which of the following points lies on the graph of the given equation in the <i>xy</i>-plane?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 410 162" role="img" aria-label="7x plus 9y equals 27. The first coordinate is x and the second is y." font-size="47" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="205" y="70">7<tspan font-style="italic">x</tspan> + 9<tspan font-style="italic">y</tspan> = 27</text><text x="205" y="130" font-size="35" fill="#ffd18b">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg></div>
  <div class="system-choices"><span><b>A</b> <span class="point-pair" role="math" aria-label="(r, −9r/7 + 27/7)">(<i>r</i>, −<span class="pq-frac"><span>9<i>r</i></span><span>7</span></span> + <span class="pq-frac"><span>27</span><span>7</span></span>)</span></span><span><b>B</b> <span class="point-pair" role="math" aria-label="(r, −7r/9 + 3)">(<i>r</i>, −<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3)</span></span><span><b>C</b> <span class="point-pair" role="math" aria-label="(−7r/9 + 3, r)">(−<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3, <i>r</i>)</span></span><span><b>D</b> <span class="point-pair" role="math" aria-label="(−9r/7 + 3, r)">(−<span class="pq-frac"><span>9<i>r</i></span><span>7</span></span> + 3, <i>r</i>)</span></span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

{% include algebra/student-video.html %}
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  {% include algebra/case-actions.html %}

  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>For each real number <i>r</i>, <strong>which of the following points lies on the graph of the given equation in the <i>xy</i>-plane?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 410 162" role="img" aria-label="7x plus 9y equals 27. The first coordinate is x and the second is y." font-size="47" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="205" y="70">7<tspan font-style="italic">x</tspan> + 9<tspan font-style="italic">y</tspan> = 27</text><text x="205" y="130" font-size="35" fill="#ffd18b">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg></div>
  <div class="system-choices"><span><b>A</b> <span class="point-pair" role="math" aria-label="(r, −9r/7 + 27/7)">(<i>r</i>, −<span class="pq-frac"><span>9<i>r</i></span><span>7</span></span> + <span class="pq-frac"><span>27</span><span>7</span></span>)</span></span><span><b>B</b> <span class="point-pair" role="math" aria-label="(r, −7r/9 + 3)">(<i>r</i>, −<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3)</span></span><span><b>C</b> <span class="point-pair" role="math" aria-label="(−7r/9 + 3, r)">(−<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3, <i>r</i>)</span></span><span><b>D</b> <span class="point-pair" role="math" aria-label="(−9r/7 + 3, r)">(−<span class="pq-frac"><span>9<i>r</i></span><span>7</span></span> + 3, <i>r</i>)</span></span></div>
</div>

  {% include algebra/case-objective.html %}

  {% include algebra/points-on-a-line.html %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>What does “for each” ask students to do?</h3>
  <p>I start with a question I can ask again at the end. “If your point lands on the line once, what have you proved?” Students can answer the original question by testing zero and eliminating three choices. I also want them to explain why the remaining choice will always work.</p>
  <h3>Why compare B and C first?</h3>
  <p>The expressions look familiar in both choices. At <i>r</i> = 0, B gives (0, 3) and C gives (3, 0). I have students plot the points before calculating. The two locations give meaning to the order of the coordinates.</p>
  <h3>What can a single example hide?</h3>
  <p>I set the slider to 27/16. Choices A, B and C now give exactly the same point. I ask students to move the slider back to zero and tell me which choices they can rule out. A single counterexample is enough.</p>
  <h3>How does the graph lead to a proof?</h3>
  <p>As students move the slider, the graph shows both the point and the value of 7<i>x</i> + 9<i>y</i>. Then I replace the numbers with <i>r</i>. The terms 7<i>r</i> and −7<i>r</i> cancel, which explains why the sum stays at 27.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>I move <i>r</i> to the second coordinate and change the equation. Students have to decide which variable to replace before they begin solving.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>I listen for a distinction between “it worked at zero” and “the terms cancel whatever number I put in.” I also ask why zero was enough to eliminate C.</p>
  <p>When students solve the new problem, I check whether they find <i>x</i>, put it first and substitute both coordinates back into the equation.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Which pair stays on the line?</h3>
  <p>For each real number <i>r</i>, <strong>which of the following points lies on the graph of the given equation in the <i>xy</i>-plane?</strong></p><div class="plot-review"><svg viewBox="0 0 410 162" role="img" aria-label="7x plus 9y equals 27. The first coordinate is x and the second is y." font-size="47" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="205" y="70">7<tspan font-style="italic">x</tspan> + 9<tspan font-style="italic">y</tspan> = 27</text><text x="205" y="130" font-size="35" fill="#ffd18b">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg><div class="system-choices"><span><b>A</b> <span class="point-pair" role="math" aria-label="(r, −9r/7 + 27/7)">(<i>r</i>, −<span class="pq-frac"><span>9<i>r</i></span><span>7</span></span> + <span class="pq-frac"><span>27</span><span>7</span></span>)</span></span><span><b>B</b> <span class="point-pair" role="math" aria-label="(r, −7r/9 + 3)">(<i>r</i>, −<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3)</span></span><span><b>C</b> <span class="point-pair" role="math" aria-label="(−7r/9 + 3, r)">(−<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3, <i>r</i>)</span></span><span><b>D</b> <span class="point-pair" role="math" aria-label="(−9r/7 + 3, r)">(−<span class="pq-frac"><span>9<i>r</i></span><span>7</span></span> + 3, <i>r</i>)</span></span></div></div><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Read the coordinates in order.</h3><p>Read the first entry as <i>x</i> and the second as <i>y</i>. The value of the expression on the left must be 27.</p></div><div class="square-math">7<i>x</i> + 9<i>y</i> = 27</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Try zero.</h3><p>At <i>r</i> = 0, B gives (0, 3). C and D give (3, 0), whose sum is 21. A gives (0, 27/7), whose sum is 243/7. Only B passes this test.</p></div><div class="square-math">7(0) + 9(3) = 27</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Keep the input general.</h3><p>In B, <i>r</i> is first. Replace <i>x</i> by <i>r</i> and leave <i>y</i> unknown.</p></div><div class="square-math">7<i>r</i> + 9<i>y</i> = 27</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Isolate the term with <i>y</i>.</h3><p>Subtract 7<i>r</i> from both sides. Keep the minus sign with 7<i>r</i>.</p></div><div class="square-math">9<i>y</i> = 27 − 7<i>r</i></div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Divide both terms by 9.</h3><p>Divide 27 and −7<i>r</i> by 9. Write the variable term first to match the choices.</p></div><div class="square-math"><i>y</i> = 3 − 7<i>r</i>/9</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check every input at once.</h3><p>Substitute the pair into the original equation. The 9 cancels the denominator. The two terms containing <i>r</i> then add to zero.</p></div><div class="square-math">7<i>r</i> − 7<i>r</i> + 27 = 27</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>B. <span class="point-pair" role="math" aria-label="(r, −7r/9 + 3)">(<i>r</i>, −<span class="pq-frac"><span>7<i>r</i></span><span>9</span></span> + 3)</span></strong>. The identity 7<i>r</i> + 9(−7<i>r</i>/9 + 3) = 27 holds for every real <i>r</i>.</p></div>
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
  <p>Test all four choices on the graph. Compare A, B and C at <i>r</i> = 27/16. What happens when you move the slider to zero?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>On the line 2x + 5y = 20, a point has the form (x, r). Which variable does <i>r</i> replace? Find the ordered pair. Show why it works for every real <i>r</i>.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Points-on-a-Line-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Points-on-a-Line-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>The second coordinate is <i>y</i>, so <strong><i>y</i> = <i>r</i></strong>. Substitute to get 2<i>x</i> + 5<i>r</i> = 20.</p>
    <p>Subtract 5<i>r</i>, then divide by 2. The pair is <strong>(10 − 5<i>r</i>/2, <i>r</i>)</strong>.</p>
    <p>Substitution gives 2(10 − 5<i>r</i>/2) + 5<i>r</i> = 20 − 5<i>r</i> + 5<i>r</i> = <strong>20</strong> for every real <i>r</i>.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · Why does reversing the coordinates matter?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Which variable does r replace?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · Why does the sum stay at 27?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Points-on-a-Line-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph comparing two points.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Points-on-a-Line-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Points-on-a-Line-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your proof with the worked answer, then try a new equation.</p>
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
<script src="{{ '/assets/portfolio/algebra-video.js' | relative_url }}" data-ticket-key="{{ page.ticket_key | escape }}" defer></script>

<script src="{{ page.lesson_url | relative_url }}report.js?v=6" defer></script>
