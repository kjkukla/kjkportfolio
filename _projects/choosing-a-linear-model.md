---
layout: project-story
order: 0.99609375
wide: true
card_title: "Choosing a Linear Model"
card_description: "Two lines slope downward. How can we tell which one fits the data? Students adjust the slope and intercept and compare each line with the same seven points."
title: "Choosing a Linear Model"
description: "Can a scatterplot trend downward when some points rise? I ask students to predict which line fits, then test the four equations against the data."
category: "Instructional design"
course: "High school algebra"
medium: "Camtasia video"
drive_id: "1Leh7-o79dUiy0G4G1MEkeXj_Nv5rBGKb"
ticket_key: "kjkportfolio.linearmodel.ticket.v1"
lesson_chapters:
  - [0, "Make a prediction"]
  - [20, "Read the whole scatterplot"]
  - [40, "Check a rising pair"]
  - [60, "Find the signed coefficient of x"]
  - [80, "Measure the rise and run"]
  - [100, "Estimate the slope"]
  - [120, "Test B at x = 1"]
  - [140, "Test C at x = 1"]
  - [165, "Check the gap at x = 8"]
  - [190, "Check the right end"]
  - [215, "Revisit the prediction"]
  - [240, "Review the exit ticket"]
learning_objective: >-
  By the end of this lesson, I can choose the linear equation that best fits a scatterplot. I can use the slope, the <i>y</i>-intercept and the gaps between the line and the points to explain my choice.
asset: "choosing-a-linear-model-cover.svg"
alt: "The equation y = b + mx beside seven scattered points and a descending line through the group."
sample_url: "/projects/choosing-a-linear-model/#start"
sample_label: "Start the Lesson"
lesson_url: "/choosing-a-linear-model/"
permalink: /projects/choosing-a-linear-model/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Choosing a Linear Model</h1>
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
    {% include algebra/choosing-a-linear-model.html %}
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can decide whether the points tend to rise or fall from left to right.</li>
    <li>I can estimate a slope using two points far apart.</li>
    <li>I can identify the slope and intercept when the constant comes first.</li>
    <li>I can compare a line’s predictions with points across the plot.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test all four equations on the scatterplot.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>The scatterplot shows the relationship between two variables, <i>x</i> and <i>y</i>. <strong>Which of the following equations is the most appropriate linear model for the data shown?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 410 232" role="img" aria-label="Scatterplot with points near (1, 8), (2, 6.5), (4, 7), (6, 4), (8, 5), (9, 4) and (11, 2)." fill="#f9fbf0" font-size="16" font-family="sans-serif"><path d="M40.0 33V199" stroke="#4a675f"/><text x="40.0" y="220" text-anchor="middle">0</text><path d="M56.7 33V199" stroke="#4a675f"/><path d="M73.4 33V199" stroke="#4a675f"/><path d="M90.1 33V199" stroke="#4a675f"/><path d="M106.8 33V199" stroke="#4a675f"/><path d="M123.5 33V199" stroke="#4a675f"/><text x="123.5" y="220" text-anchor="middle">5</text><path d="M140.2 33V199" stroke="#4a675f"/><path d="M156.9 33V199" stroke="#4a675f"/><path d="M173.6 33V199" stroke="#4a675f"/><path d="M190.3 33V199" stroke="#4a675f"/><path d="M207.0 33V199" stroke="#4a675f"/><text x="207.0" y="220" text-anchor="middle">10</text><path d="M223.7 33V199" stroke="#4a675f"/><path d="M240.4 33V199" stroke="#4a675f"/><path d="M257.1 33V199" stroke="#4a675f"/><path d="M273.8 33V199" stroke="#4a675f"/><path d="M290.5 33V199" stroke="#4a675f"/><text x="290.5" y="220" text-anchor="middle">15</text><path d="M307.2 33V199" stroke="#4a675f"/><path d="M323.9 33V199" stroke="#4a675f"/><path d="M340.6 33V199" stroke="#4a675f"/><path d="M357.3 33V199" stroke="#4a675f"/><path d="M374.0 33V199" stroke="#4a675f"/><text x="374.0" y="220" text-anchor="middle">20</text><path d="M40 199.0H374" stroke="#4a675f"/><text x="29" y="205.0" text-anchor="end">-5</text><path d="M40 190.7H374" stroke="#4a675f"/><path d="M40 182.4H374" stroke="#4a675f"/><path d="M40 174.1H374" stroke="#4a675f"/><path d="M40 165.8H374" stroke="#4a675f"/><path d="M40 157.5H374" stroke="#4a675f"/><text x="29" y="163.5" text-anchor="end">0</text><path d="M40 149.2H374" stroke="#4a675f"/><path d="M40 140.9H374" stroke="#4a675f"/><path d="M40 132.6H374" stroke="#4a675f"/><path d="M40 124.3H374" stroke="#4a675f"/><path d="M40 116.0H374" stroke="#4a675f"/><text x="29" y="122.0" text-anchor="end">5</text><path d="M40 107.7H374" stroke="#4a675f"/><path d="M40 99.4H374" stroke="#4a675f"/><path d="M40 91.1H374" stroke="#4a675f"/><path d="M40 82.8H374" stroke="#4a675f"/><path d="M40 74.5H374" stroke="#4a675f"/><text x="29" y="80.5" text-anchor="end">10</text><path d="M40 66.19999999999999H374" stroke="#4a675f"/><path d="M40 57.900000000000006H374" stroke="#4a675f"/><path d="M40 49.599999999999994H374" stroke="#4a675f"/><path d="M40 41.30000000000001H374" stroke="#4a675f"/><path d="M40 33.0H374" stroke="#4a675f"/><text x="29" y="39.0" text-anchor="end">15</text><path d="M40 33V199M40 157.5H374" fill="none" stroke="#f9fbf0" stroke-width="2"/><text x="36" y="21" font-style="italic">y</text><text x="387" y="162.5" font-style="italic">x</text><circle cx="56.7" cy="91.1" r="5.7" fill="#dcedb8"/><circle cx="73.4" cy="103.55" r="5.7" fill="#dcedb8"/><circle cx="106.8" cy="99.4" r="5.7" fill="#dcedb8"/><circle cx="140.2" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="173.6" cy="116.0" r="5.7" fill="#dcedb8"/><circle cx="190.3" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="223.7" cy="140.9" r="5.7" fill="#dcedb8"/></svg></div>
  <div class="system-choices"><span><b>A</b> <i>y</i> = 0.5 + 8.2<i>x</i></span><span><b>B</b> <i>y</i> = 0.5 − 8.2<i>x</i></span><span><b>C</b> <i>y</i> = 8.2 − 0.5<i>x</i></span><span><b>D</b> <i>y</i> = 8.2 + 0.5<i>x</i></span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

{% include algebra/student-video.html %}
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  {% include algebra/case-actions.html %}

  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>The scatterplot shows the relationship between two variables, <i>x</i> and <i>y</i>. <strong>Which of the following equations is the most appropriate linear model for the data shown?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 410 232" role="img" aria-label="Scatterplot with points near (1, 8), (2, 6.5), (4, 7), (6, 4), (8, 5), (9, 4) and (11, 2)." fill="#f9fbf0" font-size="16" font-family="sans-serif"><path d="M40.0 33V199" stroke="#4a675f"/><text x="40.0" y="220" text-anchor="middle">0</text><path d="M56.7 33V199" stroke="#4a675f"/><path d="M73.4 33V199" stroke="#4a675f"/><path d="M90.1 33V199" stroke="#4a675f"/><path d="M106.8 33V199" stroke="#4a675f"/><path d="M123.5 33V199" stroke="#4a675f"/><text x="123.5" y="220" text-anchor="middle">5</text><path d="M140.2 33V199" stroke="#4a675f"/><path d="M156.9 33V199" stroke="#4a675f"/><path d="M173.6 33V199" stroke="#4a675f"/><path d="M190.3 33V199" stroke="#4a675f"/><path d="M207.0 33V199" stroke="#4a675f"/><text x="207.0" y="220" text-anchor="middle">10</text><path d="M223.7 33V199" stroke="#4a675f"/><path d="M240.4 33V199" stroke="#4a675f"/><path d="M257.1 33V199" stroke="#4a675f"/><path d="M273.8 33V199" stroke="#4a675f"/><path d="M290.5 33V199" stroke="#4a675f"/><text x="290.5" y="220" text-anchor="middle">15</text><path d="M307.2 33V199" stroke="#4a675f"/><path d="M323.9 33V199" stroke="#4a675f"/><path d="M340.6 33V199" stroke="#4a675f"/><path d="M357.3 33V199" stroke="#4a675f"/><path d="M374.0 33V199" stroke="#4a675f"/><text x="374.0" y="220" text-anchor="middle">20</text><path d="M40 199.0H374" stroke="#4a675f"/><text x="29" y="205.0" text-anchor="end">-5</text><path d="M40 190.7H374" stroke="#4a675f"/><path d="M40 182.4H374" stroke="#4a675f"/><path d="M40 174.1H374" stroke="#4a675f"/><path d="M40 165.8H374" stroke="#4a675f"/><path d="M40 157.5H374" stroke="#4a675f"/><text x="29" y="163.5" text-anchor="end">0</text><path d="M40 149.2H374" stroke="#4a675f"/><path d="M40 140.9H374" stroke="#4a675f"/><path d="M40 132.6H374" stroke="#4a675f"/><path d="M40 124.3H374" stroke="#4a675f"/><path d="M40 116.0H374" stroke="#4a675f"/><text x="29" y="122.0" text-anchor="end">5</text><path d="M40 107.7H374" stroke="#4a675f"/><path d="M40 99.4H374" stroke="#4a675f"/><path d="M40 91.1H374" stroke="#4a675f"/><path d="M40 82.8H374" stroke="#4a675f"/><path d="M40 74.5H374" stroke="#4a675f"/><text x="29" y="80.5" text-anchor="end">10</text><path d="M40 66.19999999999999H374" stroke="#4a675f"/><path d="M40 57.900000000000006H374" stroke="#4a675f"/><path d="M40 49.599999999999994H374" stroke="#4a675f"/><path d="M40 41.30000000000001H374" stroke="#4a675f"/><path d="M40 33.0H374" stroke="#4a675f"/><text x="29" y="39.0" text-anchor="end">15</text><path d="M40 33V199M40 157.5H374" fill="none" stroke="#f9fbf0" stroke-width="2"/><text x="36" y="21" font-style="italic">y</text><text x="387" y="162.5" font-style="italic">x</text><circle cx="56.7" cy="91.1" r="5.7" fill="#dcedb8"/><circle cx="73.4" cy="103.55" r="5.7" fill="#dcedb8"/><circle cx="106.8" cy="99.4" r="5.7" fill="#dcedb8"/><circle cx="140.2" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="173.6" cy="116.0" r="5.7" fill="#dcedb8"/><circle cx="190.3" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="223.7" cy="140.9" r="5.7" fill="#dcedb8"/></svg></div>
  <div class="system-choices"><span><b>A</b> <i>y</i> = 0.5 + 8.2<i>x</i></span><span><b>B</b> <i>y</i> = 0.5 − 8.2<i>x</i></span><span><b>C</b> <i>y</i> = 8.2 − 0.5<i>x</i></span><span><b>D</b> <i>y</i> = 8.2 + 0.5<i>x</i></span></div>
</div>

  {% include algebra/case-objective.html %}

  {% include algebra/choosing-a-linear-model.html %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Can the points rise and still have a downward trend?</h3>
  <p>I start with the pair at (6, 4) and (8, 5). A student who says the points go up has read that part of the graph correctly. I ask what they would predict if they stepped back and looked at all seven points.</p>
  <h3>What makes B tempting?</h3>
  <p>Both B and C have negative slopes. The constant comes first in each equation, so I ask students to underline the number multiplying <i>x</i>, including its sign. Then we estimate how far the group falls over ten units. Would it make sense to fall 8.2 units in just one?</p>
  <h3>Why use the same point twice?</h3>
  <p>At <i>x</i> = 1, the data point is at 8. B predicts −7.7 and C predicts 7.7. Comparing both predictions with one point makes the difference visible. Next we test C in the middle and at the right edge to see whether that first close prediction holds up.</p>
  <h3>What do the sliders show?</h3>
  <p>Moving the intercept shifts the whole line. Changing the slope turns it about the intercept. I keep the points fixed so students can see how each change affects the vertical gaps.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students use a new set of points with an upward trend. They estimate the slope, choose an equation and explain why a point can fall below a useful model. They can revise their answers before watching the final minute.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>I listen for a comparison. “It slopes down” still leaves two choices. “B drops more in one step than the group drops in ten” gives a reason to choose C.</p>
  <p>On the exit ticket, I look for a distinction between the predicted height of 8 and the observed height of 7 at the same input.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Which line fits the seven points?</h3>
  <p>Use the original choices. Try each step on paper before checking the calculation.</p><div class="plot-review"><svg viewBox="0 0 410 232" role="img" aria-label="Scatterplot with points near (1, 8), (2, 6.5), (4, 7), (6, 4), (8, 5), (9, 4) and (11, 2)." fill="#f9fbf0" font-size="16" font-family="sans-serif"><path d="M40.0 33V199" stroke="#4a675f"/><text x="40.0" y="220" text-anchor="middle">0</text><path d="M56.7 33V199" stroke="#4a675f"/><path d="M73.4 33V199" stroke="#4a675f"/><path d="M90.1 33V199" stroke="#4a675f"/><path d="M106.8 33V199" stroke="#4a675f"/><path d="M123.5 33V199" stroke="#4a675f"/><text x="123.5" y="220" text-anchor="middle">5</text><path d="M140.2 33V199" stroke="#4a675f"/><path d="M156.9 33V199" stroke="#4a675f"/><path d="M173.6 33V199" stroke="#4a675f"/><path d="M190.3 33V199" stroke="#4a675f"/><path d="M207.0 33V199" stroke="#4a675f"/><text x="207.0" y="220" text-anchor="middle">10</text><path d="M223.7 33V199" stroke="#4a675f"/><path d="M240.4 33V199" stroke="#4a675f"/><path d="M257.1 33V199" stroke="#4a675f"/><path d="M273.8 33V199" stroke="#4a675f"/><path d="M290.5 33V199" stroke="#4a675f"/><text x="290.5" y="220" text-anchor="middle">15</text><path d="M307.2 33V199" stroke="#4a675f"/><path d="M323.9 33V199" stroke="#4a675f"/><path d="M340.6 33V199" stroke="#4a675f"/><path d="M357.3 33V199" stroke="#4a675f"/><path d="M374.0 33V199" stroke="#4a675f"/><text x="374.0" y="220" text-anchor="middle">20</text><path d="M40 199.0H374" stroke="#4a675f"/><text x="29" y="205.0" text-anchor="end">-5</text><path d="M40 190.7H374" stroke="#4a675f"/><path d="M40 182.4H374" stroke="#4a675f"/><path d="M40 174.1H374" stroke="#4a675f"/><path d="M40 165.8H374" stroke="#4a675f"/><path d="M40 157.5H374" stroke="#4a675f"/><text x="29" y="163.5" text-anchor="end">0</text><path d="M40 149.2H374" stroke="#4a675f"/><path d="M40 140.9H374" stroke="#4a675f"/><path d="M40 132.6H374" stroke="#4a675f"/><path d="M40 124.3H374" stroke="#4a675f"/><path d="M40 116.0H374" stroke="#4a675f"/><text x="29" y="122.0" text-anchor="end">5</text><path d="M40 107.7H374" stroke="#4a675f"/><path d="M40 99.4H374" stroke="#4a675f"/><path d="M40 91.1H374" stroke="#4a675f"/><path d="M40 82.8H374" stroke="#4a675f"/><path d="M40 74.5H374" stroke="#4a675f"/><text x="29" y="80.5" text-anchor="end">10</text><path d="M40 66.19999999999999H374" stroke="#4a675f"/><path d="M40 57.900000000000006H374" stroke="#4a675f"/><path d="M40 49.599999999999994H374" stroke="#4a675f"/><path d="M40 41.30000000000001H374" stroke="#4a675f"/><path d="M40 33.0H374" stroke="#4a675f"/><text x="29" y="39.0" text-anchor="end">15</text><path d="M40 33V199M40 157.5H374" fill="none" stroke="#f9fbf0" stroke-width="2"/><text x="36" y="21" font-style="italic">y</text><text x="387" y="162.5" font-style="italic">x</text><circle cx="56.7" cy="91.1" r="5.7" fill="#dcedb8"/><circle cx="73.4" cy="103.55" r="5.7" fill="#dcedb8"/><circle cx="106.8" cy="99.4" r="5.7" fill="#dcedb8"/><circle cx="140.2" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="173.6" cy="116.0" r="5.7" fill="#dcedb8"/><circle cx="190.3" cy="124.3" r="5.7" fill="#dcedb8"/><circle cx="223.7" cy="140.9" r="5.7" fill="#dcedb8"/></svg><div class="system-choices"><span><b>A</b> <i>y</i> = 0.5 + 8.2<i>x</i></span><span><b>B</b> <i>y</i> = 0.5 − 8.2<i>x</i></span><span><b>C</b> <i>y</i> = 8.2 − 0.5<i>x</i></span><span><b>D</b> <i>y</i> = 8.2 + 0.5<i>x</i></span></div></div><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Read the whole group.</h3><p>The points rise from (6, 4) to (8, 5). Compare the left and right ends of the entire group. Which way should a model slope?</p></div><div class="square-math">(1, 8) → (11, 2)</div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Find the slope in each equation.</h3><p>Look for the number multiplying <i>x</i>. A and D rise. B and C both fall. Keep both for now.</p></div><div class="square-math">B &nbsp; −8.2<br>C &nbsp; −0.5</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Estimate the slope.</h3><p>Use two points far apart. Divide the change in height by the change in <i>x</i>. This gives a rough check on steepness.</p></div><div class="square-math">(2 − 8) ÷ (11 − 1)<br>= −6 ÷ 10 = −0.6</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Test B at the first point.</h3><p>The first point is at (1, 8). Substitute 1 for <i>x</i> in B. Its prediction is 15.7 units below the point.</p></div><div class="square-math">0.5 − 8.2(1)<br>= −7.7</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Test C at the same point.</h3><p>C starts at 8.2 when <i>x</i> is zero. One step right lowers the line by 0.5. The prediction is just 0.3 unit below 8.</p></div><div class="square-math">8.2 − 0.5(1)<br>= 7.7</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check two more points.</h3><p>At <i>x</i> = 8, the point is at 5. At <i>x</i> = 11, the point is at 2. Compare each height with the model. Both gaps are under one unit.</p></div><div class="square-math">8.2 − 0.5(8) = 4.2<br>8.2 − 0.5(11) = 2.7</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>C. <i>y</i> = 8.2 − 0.5<i>x</i></strong>. Its gentle downward slope and starting height keep the line close to the points across the plot.</p></div>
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
  <p>Test all four equations on the scatterplot. Adjust the slope and intercept one at a time and compare the vertical gaps.</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>A new scatterplot contains (0, 2), (2, 5), (4, 7), (6, 11) and (8, 14). Estimate the slope using the endpoints, write the line through them and compare its prediction at <i>x</i> = 4 with the point.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Choosing-a-Linear-Model-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Choosing-a-Linear-Model-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>The rise is 14 − 2 = 12 and the run is 8 − 0 = 8. The slope is <strong>12 ÷ 8 = 1.5</strong>.</p>
    <p>The point (0, 2) gives an intercept of 2. The equation is <strong><i>y</i> = 2 + 1.5<i>x</i></strong>.</p>
    <p>At <i>x</i> = 4 the line predicts 2 + 1.5(4) = <strong>8</strong>. The point (4, 7) is <strong>one unit below the line</strong>.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · Which choices match the overall direction?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · How steep is B compared with the data?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · Where does C come close to the points?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Choosing-a-Linear-Model-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a scatterplot with the fitted line.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Choosing-a-Linear-Model-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Choosing-a-Linear-Model-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a new set of points.</p>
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
