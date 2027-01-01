---
layout: project-story
order: 0
featured: true
card_title: "Completing the Square"
card_description: "Why can 3x² − 6x equal −3 but never −4? Make a prediction, follow a worked example, and test your reasoning with an interactive graph. Get feedback as you practice."
title: "Completing the Square"
description: "Which values of t make 3x² − 6x = t have no real solutions? Work through an example, test your prediction on an interactive graph, and try a new equation on your own."
category: "Instructional design"
course: "High school algebra"
medium: "Camtasia video"
drive_id: "1qWFbtoTGDsKKg8cXYQ3KS60lRim9BqaH"
learning_objective: >-
  By the end of this lesson, I can complete the square to determine which of the four values of <i>t</i> makes <span class="sq-equation">3<i>x</i>² − 6<i>x</i> = <i>t</i></span> have no real solutions. I can use a graph to explain why.
asset: "completing-the-square-cover.svg"
alt: "The equation 3x² − 6x = t beside a parabola and a horizontal line that intersect twice."
sample_url: "/projects/completing-the-square/#start"
sample_label: "Start the Lesson"
lesson_url: "/completing-the-square/"
permalink: /projects/completing-the-square/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=8">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Completing the Square</h1>
  </div>
  <a id="sq-overview-link" class="text-link" href="#checklist">Lesson checklist</a>
</div>
<div id="start" tabindex="-1" hidden>
{% include square-opening.html %}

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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Explore the graph at −4, −3, and −1.</span><span aria-hidden="true">→</span></a>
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
  {% include square-problem.html context="lesson" %}
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Completing the Square, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/completing-the-square-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}#t=0,240">Open the worked example</a>
  </video>
  <figcaption id="film-caption"><span>{{ page.medium }}</span></figcaption>
  <p id="square-timing">The video pauses at 4:00 for guided practice. Watch the final minute after the exit ticket.</p>
  <div id="square-stop" role="status" hidden>
    <strong>Paused at 4:00.</strong> Check off Step 2 below, then <a href="#guide">work through the six steps</a>.
  </div>
  <details id="sq-chapters">
    <summary><strong>Video chapters</strong><span>Replay a step</span><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
    <ol aria-label="Jump to a point in the video">
      <li><button type="button" data-time="0" aria-controls="review-video"><span>0:00</span>Make a prediction</button></li>
      <li><button type="button" data-time="22" aria-controls="review-video"><span>0:22</span>Can a square be negative?</button></li>
      <li><button type="button" data-time="45" aria-controls="review-video"><span>0:45</span>Divide every term by 3</button></li>
      <li><button type="button" data-time="73" aria-controls="review-video"><span>1:13</span>Halve −2, then square it</button></li>
      <li><button type="button" data-time="103" aria-controls="review-video"><span>1:43</span>Add 1 to both sides</button></li>
      <li><button type="button" data-time="115" aria-controls="review-video"><span>1:55</span>Rewrite the left side as a square</button></li>
      <li><button type="button" data-time="135" aria-controls="review-video"><span>2:15</span>Look for a negative right side</button></li>
      <li><button type="button" data-time="164" aria-controls="review-video"><span>2:44</span>Solve the inequality</button></li>
      <li><button type="button" data-time="186" aria-controls="review-video"><span>3:06</span>Test the boundary</button></li>
      <li><button type="button" data-time="195" aria-controls="review-video"><span>3:15</span>Count intersections on the graph</button></li>
      <li><button type="button" data-time="220" aria-controls="review-video"><span>3:40</span>Check your prediction</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  {% include square-problem.html context="study" %}

  {% include algebra/case-objective.html %}

  {% include algebra/completing-the-square.html context="study" %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### What makes −3 different from −4?

A student might reason that a square can’t be negative, so neither can 3x² − 6x. I ask for a prediction before showing any algebra. Then we try *x* = 1. The expression equals −3. Now we have a reason to complete the square. How much lower can it go?

Completing the square gives <span class="square-math">3(<i>x</i> − 1)² − 3 = <i>t</i></span>. The squared term is always zero or positive, so the lowest possible value is −3. The line <i>y</i> = −3 touches the parabola at (1, −3). The line <i>y</i> = −4 lies below it. Only **A) −4** gives no real solutions.

### Where does the 1 come from?

I break the calculation into six steps to reduce **cognitive load**. When I divide by 3, I show the divisor under every term, including *t*. After dividing, the coefficient of *x* is −2. Half of −2 is −1, and squaring −1 gives 1. I add that 1 to both sides to keep the equation balanced. Expanding (x − 1)² lets students check that the 1 is already there.

### How can students check their reasoning?

I use the graph as a **formative assessment**. Students predict how many times a horizontal line will meet the curve, then move it from −4 to −3 to −1. If they count the point of tangency as two solutions, I’d ask them to name the two distinct *x* values. There’s only one.

### Why pause at four minutes?

I gradually remove the **scaffolding** as students practice. At four minutes, I pause before showing my solution to the exit ticket. Students try a new equation and commit to all three answers before they see feedback. To check for **transfer of learning**, I change the sign of the middle term in the follow-up problem. Can students still find the boundary?

  <h3 class="kicker">Exit Ticket</h3>
  <p>Students complete the square for <span class="square-math"><i>x</i>² − 4<i>x</i> = <i>k</i></span>, find the values of <i>k</i> that give no real solutions, and explain what happens at the boundary. They can respond online, on paper, or in a fillable PDF.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>I’d check whether the student adds the same amount to both sides and explains how they chose it. I’d also look for a substitution in the original equation that shows whether the boundary belongs in the inequality.</p>
  <p>If the graph and the inequality disagree, I’d ask the student to draw a horizontal line through the vertex. How many times does it meet the curve? Which step in the calculation tells the same story?</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">When are there no real solutions?</h3>
  <p>Start with <span class="square-math">3<i>x</i>² − 6<i>x</i> = <i>t</i></span>. Write each step on paper before you check the equation. Where does the 1 come from in step 3?</p>
  <ol>
    <li id="guide-divide" tabindex="-1">
      <div><h3>Divide every term by 3.</h3><p>Make the coefficient of <i>x</i>² equal to 1. Divide the right side by 3, too.</p></div>
      <div class="square-math">3<i>x</i>²/3 − 6<i>x</i>/3 = <i>t</i>/3<br><i>x</i>² − 2<i>x</i> = <i>t</i>/3</div>
    </li>
    <li id="guide-square" tabindex="-1">
      <div><h3>Halve −2, then square it.</h3><p>In (<i>x</i> + <i>a</i>)², the middle term is 2<i>ax</i>. To get −2<i>x</i>, use <i>a</i> = −1. Its square gives the missing term.</p></div>
      <div class="square-math">−2 ÷ 2 = −1<br>(−1)² = 1</div>
    </li>
    <li>
      <div><h3>Add 1 to both sides.</h3><p>The left side increases by 1. Increase the right side by the same amount to keep the equation balanced.</p></div>
      <div class="square-math"><i>x</i>² − 2<i>x</i> + 1 = <i>t</i>/3 + 1</div>
    </li>
    <li>
      <div><h3>Rewrite the left side as a square.</h3><p>Expand (<i>x</i> − 1)(<i>x</i> − 1) to check. The 1 is already in the square, so the right side stays the same.</p></div>
      <div class="square-math">(<i>x</i> − 1)² = <i>t</i>/3 + 1</div>
    </li>
    <li id="guide-boundary" tabindex="-1">
      <div><h3>Look for a negative right side.</h3><p>A real square can equal zero or a positive number. Which values of <i>t</i> would force it to be negative?</p></div>
      <div class="square-math">(<i>x</i> − 1)² ≥ 0<br><i>t</i>/3 + 1 &lt; 0</div>
    </li>
    <li>
      <div><h3>Solve the inequality.</h3><p>Subtract 1 from both sides. Multiply both sides by 3. Since 3 is positive, the inequality keeps its direction.</p></div>
      <div class="square-math"><i>t</i>/3 &lt; −1<br><strong><i>t</i> &lt; −3</strong></div>
    </li>
  </ol>
  <div class="square-result">
    <h3>Check your prediction</h3>
    <p><strong>A) −4</strong> is the only choice below −3. It would make the square equal −⅓. At <i>t</i> = −3, the square equals zero and <i>x</i> = 1 works. That’s why the inequality is strict.</p>
  </div>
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
  <p>Predict how many times the line <span class="square-math"><i>y</i> = <i>t</i></span> will meet the parabola at −4, −3, and −1. Move the line to check each prediction. How does the lowest point of the curve explain the change?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try <span class="square-math"><i>x</i>² − 4<i>x</i> = <i>k</i></span> on your own. Complete the square, find the values of <i>k</i> that give no real solutions, and explain what happens at the boundary.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Completing-the-Square-Questions.pdf">Download questions (PDF)</a>
  </div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Completing-the-Square-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>Half of −4 is −2. Squaring −2 gives 4. Add 4 to both sides to get <span class="square-math">(<i>x</i> − 2)² = <i>k</i> + 4</span>.</p>
    <p>A real square can’t be negative. There are no real solutions when <i>k</i> + 4 &lt; 0, so <strong><i>k</i> &lt; −4</strong>. At <i>k</i> = −4 the square equals zero, giving one solution, <strong><i>x</i> = 2</strong>. Substituting confirms it because 2² − 4(2) = −4.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-divide">Step 1</a> · Why divide every term by 3?</li>
    <li><a href="#guide-square">Steps 2–4</a> · Where does the 1 come from, and why add it only once?</li>
    <li><a href="#guide-boundary">Steps 5–6</a> · What happens when the square equals zero?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Completing-the-Square-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps, and a graph of the original equation.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Completing-the-Square-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Completing-the-Square-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a positive middle term.</p>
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

<script src="{{ page.lesson_url | relative_url }}checklist.js?v=8" defer></script>
<script src="{{ page.lesson_url | relative_url }}guide.js?v=8" defer></script>

<script src="{{ page.lesson_url | relative_url }}report.js?v=6" defer></script>
