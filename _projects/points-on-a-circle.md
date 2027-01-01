---
layout: project-story
order: 0.99951171875
wide: true
card_title: "Points on a Circle"
card_description: "Why can a point on this circle have a first coordinate of −14 but never −16? Students move a vertical line across the circle and use the radius to explain what they see."
title: "Points on a Circle"
description: "One step to the right takes a vertical line from missing the circle to touching it. One more step gives two intersections. I ask students to explain what changes and use the equation to check their prediction."
category: "Instructional design"
course: "High school algebra"
medium: "Camtasia video"
drive_id: "1acizreaAW3JAg0X7HQNuIrprztJW-pDs"
ticket_key: "kjkportfolio.pointsonacircle.ticket.v1"
lesson_chapters:
  - [0, "Make a prediction"]
  - [20, "Read the first coordinate"]
  - [40, "Find the center"]
  - [60, "Find the radius"]
  - [80, "Locate the left and right edges"]
  - [100, "Write the interval"]
  - [120, "Check −14 by substitution"]
  - [140, "Compare −16, −15 and −14"]
  - [165, "Rule out 11 and 19"]
  - [190, "Move the vertical line"]
  - [215, "Revisit your prediction"]
  - [240, "Review the exit ticket"]
learning_objective: >-
  By the end of this lesson, I can use the center and radius of a circle to find all possible values of the first coordinate <i>a</i>. I can use a vertical line and the equation to explain which answer works.
asset: "points-on-a-circle-cover.svg"
alt: "A vertical line crosses a circle twice. Both points share the same x-coordinate."
sample_url: "/projects/points-on-a-circle/#start"
sample_label: "Start the Lesson"
lesson_url: "/points-on-a-circle/"
permalink: /projects/points-on-a-circle/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Points on a Circle</h1>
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
    {% include algebra/points-on-a-circle.html %}
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can find the center and radius from the equation.</li>
    <li>I can find the leftmost and rightmost points on the circle.</li>
    <li>I can explain when a vertical line meets the circle zero, one or two times.</li>
    <li>I can substitute my choice for <i>a</i> and show that a real value of <i>b</i> exists.</li></ul>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>The graph of the given equation is a circle in the <i>xy</i>-plane. The point (<i>a</i>, <i>b</i>) lies on the circle. <strong>Which of the following is a possible value for <i>a</i>?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 440 158" role="img" aria-label="(x + 4)² + (y − 19)² = 121. The first coordinate of the point is a." font-size="33" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="220" y="67">(x + 4)² + (y − 19)² = 121</text><text x="220" y="127" font-size="35" font-style="italic" fill="#ffd18b">(a, b)</text></svg></div>
  <div class="system-choices"><span><b>A</b> −16</span><span><b>B</b> −14</span><span><b>C</b> 11</span><span><b>D</b> 19</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

{% include algebra/student-video.html %}
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  {% include algebra/case-actions.html %}

  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>The graph of the given equation is a circle in the <i>xy</i>-plane. The point (<i>a</i>, <i>b</i>) lies on the circle. <strong>Which of the following is a possible value for <i>a</i>?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 440 158" role="img" aria-label="(x + 4)² + (y − 19)² = 121. The first coordinate of the point is a." font-size="33" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="220" y="67">(x + 4)² + (y − 19)² = 121</text><text x="220" y="127" font-size="35" font-style="italic" fill="#ffd18b">(a, b)</text></svg></div>
  <div class="system-choices"><span><b>A</b> −16</span><span><b>B</b> −14</span><span><b>C</b> 11</span><span><b>D</b> 19</span></div>
</div>

  {% include algebra/case-objective.html %}

  {% include algebra/points-on-a-circle.html %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Why put −16 next to −14?</h3>
  <p>Both numbers sit one unit from −15. On a number line that looks symmetrical. On this circle it makes all the difference. I ask students to predict what happens when a vertical line moves from one value to the other.</p>
  <h3>Where should the measuring start?</h3>
  <p>A student might choose 11 after correctly finding the radius. I ask, “Eleven units from where?” Starting at −4 instead of zero puts the right edge at 7. The question helps me distinguish a mistake in reading the center from a mistake in finding the radius.</p>
  <h3>Why stop at −15?</h3>
  <p>I give students a way to move one unit at a time. At −16 the line misses. At −15 it touches the circle once. At −14 it crosses twice. The single point at the boundary explains why the interval includes its endpoints.</p>
  <h3>What does “possible” mean here?</h3>
  <p>The question gives no value for <i>b</i>. Substituting −14 leaves (<i>b</i> − 19)² = 21. Either real square root gives a point, and one point is enough to justify the choice. The graph shows why there are two.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>I change the center and radius and ask about <i>b</i>. Students have to measure up and down, then find two points that share a height.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>I listen for students to name the starting coordinate before adding or subtracting the radius. I ask them to explain why −15 works even though it isn’t an answer choice.</p>
  <p>On the exit ticket, I look for two different first coordinates with the same second coordinate. A student who can check both points in the equation has connected the graph to the algebra.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">How far left and right does the circle reach?</h3>
  <p>The graph of the given equation is a circle in the <i>xy</i>-plane. The point (<i>a</i>, <i>b</i>) lies on the circle. <strong>Which of the following is a possible value for <i>a</i>?</strong></p><div class="plot-review"><svg viewBox="0 0 440 158" role="img" aria-label="(x + 4)² + (y − 19)² = 121. The first coordinate of the point is a." font-size="33" fill="#f9fbf0" text-anchor="middle" font-family="Georgia,serif"><text x="220" y="67">(x + 4)² + (y − 19)² = 121</text><text x="220" y="127" font-size="35" font-style="italic" fill="#ffd18b">(a, b)</text></svg><div class="system-choices"><span><b>A</b> −16</span><span><b>B</b> −14</span><span><b>C</b> 11</span><span><b>D</b> 19</span></div></div><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Read the first coordinate.</h3><p>The point is (<i>a</i>, <i>b</i>). Every point on a vertical line has the same first coordinate. Imagine sliding the line sideways until it meets the circle.</p></div><div class="square-math"><i>x</i> = <i>a</i></div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Locate the center.</h3><p>In standard form, the squared terms are (<i>x</i> − <i>h</i>)² and (<i>y</i> − <i>k</i>)². Since <i>x</i> + 4 = <i>x</i> − (−4), the horizontal coordinate of the center is −4. The vertical coordinate is 19.</p></div><div class="square-math">(−4, 19)</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Find the radius.</h3><p>The right side gives the square of the radius. Take the positive square root of 121 to get a distance.</p></div><div class="square-math"><i>r</i> = √121 = 11</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Move left and right.</h3><p>Start at −4. Subtract 11 to reach (−15, 19). Add 11 to −4 to reach (7, 19). Both points belong to the circle.</p></div><div class="square-math">−4 − 11 = −15<br>−4 + 11 = 7</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Compare the choices.</h3><p>The first coordinate can be any value from −15 through 7. Choice A is too far left. Choices C and D are too far right. Only −14 is in the interval.</p></div><div class="square-math">−15 ≤ <i>a</i> ≤ 7</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Verify that a point exists.</h3><p>Set <i>x</i> = −14. The first square is (−14 + 4)² = 100. Subtract 100 from 121. The remaining 21 is positive, so there are two possible heights.</p></div><div class="square-math">(<i>b</i> − 19)² = 21<br><i>b</i> = 19 ± √21</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>B. −14</strong>. One point is (−14, 19 + √21). Substitution gives 100 + 21 = 121.</p></div>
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
  <p>Test all four choices. Move the line from −16 to −15 to −14. Why does the number of intersections change with each move?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>For the circle (x − 6)² + (y + 3)² = 25, a point has coordinates (<i>a</i>, <i>b</i>). Find the center and radius. Which values of <i>b</i> are possible? Find both points with <i>b</i> = 1.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Points-on-a-Circle-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Points-on-a-Circle-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>The center is <strong>(6, −3)</strong> and the radius is <strong>5</strong> because 5² = 25.</p>
    <p>Start at −3 and move down and up by 5. The possible heights are <strong>−8 ≤ <i>b</i> ≤ 2</strong>.</p>
    <p>At <i>b</i> = 1, (<i>a</i> − 6)² + 16 = 25. Then (<i>a</i> − 6)² = 9, so <i>a</i> = 6 ± 3. The two points are <strong>(3, 1) and (9, 1)</strong>.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · Which coordinate matters, and where is the center?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Where does the radius take you?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · How can you check that −14 works?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Points-on-a-Circle-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph showing both intersections.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Points-on-a-Circle-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Points-on-a-Circle-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your work with the key, then try a new circle.</p>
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
