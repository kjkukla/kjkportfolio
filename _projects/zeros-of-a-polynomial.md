---
layout: project-story
order: 0.999755859375
wide: true
card_title: "Zeros of a Polynomial"
card_description: "Why might a student get 38 by adding one value for each factor? Students trace the graph to explain why a repeated zero counts once."
title: "Zeros of a Polynomial"
description: "A curve touches the axis and turns back. Does that point count as a zero? Students use the factors of a polynomial to predict where the graph will cross or turn, then check their reasoning with a slider."
category: "Instructional design"
course: "High school algebra"
medium: "Instructional video"
drive_id: "113dbTi2NPPCx0Pde8M7KoZmYosVLefcZ"
ticket_key: "kjkportfolio.polynomialzeros.ticket.v1"
lesson_chapters:
  - [0, "Make a prediction"]
  - [20, "Identify the input"]
  - [40, "Use the zero product property"]
  - [60, "Count distinct zeros"]
  - [80, "Solve for w"]
  - [100, "Match each input to w"]
  - [120, "Check by substitution"]
  - [140, "Substitute 7 − w into every factor"]
  - [165, "Why might someone get 38?"]
  - [190, "Compare crossing and touching"]
  - [215, "Revisit your prediction"]
  - [240, "Review the exit ticket"]
learning_objective: >-
  By the end of this lesson, I can use the factors of a polynomial to find its distinct zeros. I can use those zeros to find every possible value of <i>w</i> in <i>g</i>(7 − <i>w</i>) = 0 and explain why each value counts once.
asset: "zeros-of-a-polynomial-cover.svg"
alt: "The graph of g(7 − w) crosses the horizontal axis twice and touches it at a third point."
sample_url: "/projects/zeros-of-a-polynomial/#start"
sample_label: "Start the Lesson"
lesson_url: "/zeros-of-a-polynomial/"
permalink: /projects/zeros-of-a-polynomial/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Zeros of a Polynomial</h1>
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
    {% include algebra/zeros-of-a-polynomial.html %}
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can name every input that makes a factor zero.</li><li>I can explain why a squared factor gives one distinct zero.</li><li>I can solve 7 − <i>w</i> = <i>x</i> for each zero and check the result.</li><li>I can use the graph to justify which values of <i>w</i> belong in the sum.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test all four values on the graph.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>The function <i>g</i> is defined by <i>g</i>(<i>x</i>) = <i>x</i>(<i>x</i> − 2)(<i>x</i> + 6)². The value of <i>g</i>(7 − <i>w</i>) is 0, where <i>w</i> is a constant. <strong>What is the sum of all possible values of <i>w</i>?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 440 158" role="img" aria-label="g(x) = x(x − 2)(x + 6)². g(7 − w) = 0." font-size="34" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="220" y="62">g(x) = x(x − 2)(x + 6)²</text><text x="220" y="126" font-size="37" fill="#ffd18b">g(7 − w) = 0</text></svg></div>
  <div class="system-choices"><span><b>A</b> −4</span><span><b>B</b> 17</span><span><b>C</b> 25</span><span><b>D</b> 38</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

{% include algebra/student-video.html %}
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  {% include algebra/case-actions.html %}

  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>The function <i>g</i> is defined by <i>g</i>(<i>x</i>) = <i>x</i>(<i>x</i> − 2)(<i>x</i> + 6)². The value of <i>g</i>(7 − <i>w</i>) is 0, where <i>w</i> is a constant. <strong>What is the sum of all possible values of <i>w</i>?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 440 158" role="img" aria-label="g(x) = x(x − 2)(x + 6)². g(7 − w) = 0." font-size="34" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="220" y="62">g(x) = x(x − 2)(x + 6)²</text><text x="220" y="126" font-size="37" fill="#ffd18b">g(7 − w) = 0</text></svg></div>
  <div class="system-choices"><span><b>A</b> −4</span><span><b>B</b> 17</span><span><b>C</b> 25</span><span><b>D</b> 38</span></div>
</div>

  {% include algebra/case-objective.html %}

  {% include algebra/zeros-of-a-polynomial.html %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>What does an answer of −4 tell me?</h3>
  <p>A student who adds 0, 2 and −6 has found every zero of <i>g</i>. Before asking for another calculation, I ask the student to point to the input in <i>g</i>(7 − <i>w</i>). That tells me whether we need to revisit factoring or the meaning of the notation.</p>
  <h3>Why use two rows?</h3>
  <p>I write the zeros of <i>g</i> in one row and the corresponding values of <i>w</i> directly below them. I ask students to read the last column both ways. Starting with −6 gives 13. Starting with 13 gives 7 − 13 = −6. That second reading catches a sign error.</p>
  <h3>Where does 38 come from?</h3>
  <p>Writing the squared factor twice gives two copies of 13 in the second row. I ask, “If you point to 13 twice, have you pointed to two different places?” The graph gives us a way to settle the question.</p>
  <h3>Does the curve have to cross?</h3>
  <p>I ask students to compare 12 and 13 on the slider. At 12 the curve is above the axis. At 13 it reaches the axis and turns back. The factor (13 − <i>w</i>)² stays positive on either side, which explains the turn. The height at 13 is still zero.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>I move the square to the first factor, change the input to 5 − <i>t</i> and remove the factor <i>x</i>. Three questions separate finding the zeros, solving for <i>t</i> and adding its distinct values.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>I look for a student to pair each value of <i>w</i> with its input and check it in the original expression. If a student chooses 17, I ask them to try 7 + 2 = 9 and check whether 7 − 9 gives 2.</p>
  <p>On the exit ticket, I ask why the student included 7 just once. A convincing explanation connects the two copies of the factor to a single point on the graph.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Which numbers belong in the sum?</h3>
  <p>The function <i>g</i> is defined by <i>g</i>(<i>x</i>) = <i>x</i>(<i>x</i> − 2)(<i>x</i> + 6)². The value of <i>g</i>(7 − <i>w</i>) is 0, where <i>w</i> is a constant. <strong>What is the sum of all possible values of <i>w</i>?</strong></p><div class="plot-review"><svg viewBox="0 0 440 158" role="img" aria-label="g(x) = x(x − 2)(x + 6)². g(7 − w) = 0." font-size="34" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="220" y="62">g(x) = x(x − 2)(x + 6)²</text><text x="220" y="126" font-size="37" fill="#ffd18b">g(7 − w) = 0</text></svg><div class="system-choices"><span><b>A</b> −4</span><span><b>B</b> 17</span><span><b>C</b> 25</span><span><b>D</b> 38</span></div></div><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Name the input.</h3><p>The function takes in 7 − <i>w</i> and returns 0. Give the input a short name, <i>x</i>, so we can find the zeros of <i>g</i> first.</p></div><div class="square-math"><i>x</i> = 7 − <i>w</i><br><i>g</i>(<i>x</i>) = 0</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Look for zero factors.</h3><p>A product is zero when at least one factor is zero. The first factor, <i>x</i>, gives 0. To make the second factor zero, solve <i>x</i> − 2 = 0.</p></div><div class="square-math"><i>x</i> = 0<br><i>x</i> = 2</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Count the repeated zero once.</h3><p>Both copies of <i>x</i> + 6 become zero at −6. The exponent tells us the zero has multiplicity two. There is only one number −6 on the number line.</p></div><div class="square-math">(<i>x</i> + 6)² = 0<br><i>x</i> = −6</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Solve for the requested variable.</h3><p>We know the input must be 0, 2 or −6. Add <i>w</i> to both sides of 7 − <i>w</i> = <i>x</i>, then subtract <i>x</i> from both sides.</p></div><div class="square-math">7 = <i>x</i> + <i>w</i><br><i>w</i> = 7 − <i>x</i></div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Match each input to a value of w.</h3><p>Subtract each zero from 7. In the last row, subtracting a negative is the same as adding its opposite.</p></div><div class="square-math">7 − 0 = 7<br>7 − 2 = 5<br>7 − (−6) = 13</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check and add.</h3><p>Put 7, 5 and 13 back into 7 − <i>w</i>. They give 0, 2 and −6, so each makes the product zero. Each distinct value of <i>w</i> belongs in the sum once.</p></div><div class="square-math">7 + 5 + 13 = 25</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>C. 25</strong>. If you got 38, underline each 13 in your list. Both came from the same input, −6.</p></div>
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
  <p>Test <i>w</i> = 5, 7, 12 and 13. At which values is the height zero? Where does the curve turn back?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>Let <i>h</i>(<i>x</i>) = (<i>x</i> + 2)²(<i>x</i> − 3). Suppose <i>h</i>(5 − <i>t</i>) = 0. Find the distinct zeros of <i>h</i>, the possible values of <i>t</i> and their sum.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Zeros-of-a-Polynomial-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Zeros-of-a-Polynomial-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p><strong>1. B.</strong> The factors <i>x</i> + 2 and <i>x</i> − 3 give the two distinct zeros <strong>−2 and 3</strong>.</p>
    <p><strong>2. A.</strong> Solving 5 − <i>t</i> = −2 gives 7. Solving 5 − <i>t</i> = 3 gives 2. Check that 5 − 7 = −2 and 5 − 2 = 3.</p>
    <p><strong>3. C.</strong> The repeated factor gives 7 twice, so include 7 once. The sum is <strong>7 + 2 = 9</strong>.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · What is the input, and when is a product zero?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Why do we list −6 once? How do we isolate <i>w</i>?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · How can you check each value before adding?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Zeros-of-a-Polynomial-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph showing all three zeros.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Zeros-of-a-Polynomial-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Zeros-of-a-Polynomial-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your work with the key, then try a new polynomial.</p>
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
