---
layout: project-story
order: 0.998046875
wide: true
card_title: "Successive Percent Changes"
card_description: "A student multiplies 85 by 0.60 and gets the right answer. Did they solve the problem? I use two sliders to show why the starting amount matters each time."
title: "Successive Percent Changes"
description: "If you take away 60% and then add 50%, how much of the original amount do you have? I ask students to trace both changes on a bar graph and explain which number counts as the whole each time."
category: "Instructional design"
course: "High school algebra"
medium: "Camtasia video"
drive_id: "1_cR022roOhx__IyF_5pVO4w4R5rHRShl"
ticket_key: "kjkportfolio.percentchanges.ticket.v1"
lesson_chapters:
  - [0, "Make a prediction"]
  - [20, "Start with 85"]
  - [40, "See what remains"]
  - [60, "Find b"]
  - [80, "Separate the loss from what remains"]
  - [100, "Change the base"]
  - [120, "Add half of 34"]
  - [140, "Combine the two multipliers"]
  - [165, "Why does 51 appear twice?"]
  - [190, "Compare the amounts"]
  - [215, "Check the overall change"]
  - [240, "Review the exit ticket"]
learning_objective: >-
  By the end of this lesson, I can find a value after two percent changes and use a bar graph to explain which amount represents 100% at each step.
asset: "successive-percent-changes-cover.svg"
alt: "Three bars show a starting amount of 85, the amount left after a 60% decrease and the result of increasing that smaller amount by 50%."
sample_url: "/projects/successive-percent-changes/#start"
sample_label: "Start the Lesson"
lesson_url: "/successive-percent-changes/"
permalink: /projects/successive-percent-changes/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Successive Percent Changes</h1>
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
    {% include algebra/successive-percent-changes.html %}
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can identify the starting amount for each change.</li>
    <li>I can explain the difference between the amount removed and the amount left.</li>
    <li>I can use two multipliers to calculate the final value.</li>
    <li>I can compare the final value with the original to check the overall percent change.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Test all four pairs of percent changes.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>The number <i>a</i> is 50% greater than the number <i>b</i>. The number <i>b</i> is 60% less than 85. <strong>What is the value of <i>a</i>?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 410 166" role="img" aria-label="Start at 85. Decrease by 60% to get b. Increase b by 50% to get a." font-size="22" fill="#f9fbf0" text-anchor="middle"><g stroke="#dcebbb" stroke-width="2.8" fill="none"><path d="M80 90h82m-11 -9 11 9-11 9M247 90h82m-11 -9 11 9-11 9"/></g><g fill="#2a5147" stroke="#82a08f"><circle cx="40" cy="90" r="33"/><circle cx="205" cy="90" r="33"/><circle cx="370" cy="90" r="33"/></g><g font-size="34" font-family="Georgia,serif"><text x="40" y="101">85</text><text x="205" y="101" font-style="italic">b</text><text x="370" y="101" font-style="italic">a</text></g><g fill="#ffce8a"><text x="122" y="68">−60%</text><text x="287" y="68">+50%</text></g></svg></div>
  <div class="system-choices"><span><b>A</b> 19</span><span><b>B</b> 41</span><span><b>C</b> 51</span><span><b>D</b> 71</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

{% include algebra/student-video.html %}
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  {% include algebra/case-actions.html %}

  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>The number <i>a</i> is 50% greater than the number <i>b</i>. The number <i>b</i> is 60% less than 85. <strong>What is the value of <i>a</i>?</strong></p></div>
  <div class="model-plot"><svg viewBox="0 0 410 166" role="img" aria-label="Start at 85. Decrease by 60% to get b. Increase b by 50% to get a." font-size="22" fill="#f9fbf0" text-anchor="middle"><g stroke="#dcebbb" stroke-width="2.8" fill="none"><path d="M80 90h82m-11 -9 11 9-11 9M247 90h82m-11 -9 11 9-11 9"/></g><g fill="#2a5147" stroke="#82a08f"><circle cx="40" cy="90" r="33"/><circle cx="205" cy="90" r="33"/><circle cx="370" cy="90" r="33"/></g><g font-size="34" font-family="Georgia,serif"><text x="40" y="101">85</text><text x="205" y="101" font-style="italic">b</text><text x="370" y="101" font-style="italic">a</text></g><g fill="#ffce8a"><text x="122" y="68">−60%</text><text x="287" y="68">+50%</text></g></svg></div>
  <div class="system-choices"><span><b>A</b> 19</span><span><b>B</b> 41</span><span><b>C</b> 51</span><span><b>D</b> 71</span></div>
</div>

  {% include algebra/case-objective.html %}

  {% include algebra/successive-percent-changes.html %}

  {% include algebra/case-video.html %}

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Can a correct answer hide a mistake?</h3>
  <p>A student who circles 51 may have stopped after calculating 60% of 85. I ask, “What does your 51 represent?” If the student says it’s the amount taken away, I ask how much is left. That question tells me whether we need to revisit the first change or move on to the second.</p>
  <h3>Why start with the second sentence?</h3>
  <p>The question names <i>a</i> first, but the only known amount is 85. I ask students to draw two arrows from 85 to <i>b</i> to <i>a</i>. Then they label each arrow with the change it represents.</p>
  <h3>Where does the second 51 come from?</h3>
  <p>After the decrease, 34 becomes the new whole. I keep the bar for 34 in view and ask students to add half its length. The extra 17 brings the total to 51. Now students can point to the amount removed and the final amount separately.</p>
  <h3>What do the sliders show?</h3>
  <p>I leave the decrease at 60% and change the increase to 100%. The amount removed is still 51, but the final value is now 68. Changing one number exposes the coincidence in the original problem.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students find the sale price of an $80 jacket, apply a second price change and compare the result with the original price. The new numbers let me check whether students can identify the whole on their own.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>I look for a student who can explain why the increase is half of 34 and why adding 17 leaves the final value below 85.</p>
  <p>On the exit ticket, I look for three different uses of the word “of.” Students take 25% of $80, add 20% of $60 and express the $8 difference as a percent of $80.</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Which number is the whole each time?</h3>
  <p>The number <i>a</i> is 50% greater than the number <i>b</i>. The number <i>b</i> is 60% less than 85. <strong>What is the value of <i>a</i>?</strong></p><div class="plot-review"><svg viewBox="0 0 410 166" role="img" aria-label="Start at 85. Decrease by 60% to get b. Increase b by 50% to get a." font-size="22" fill="#f9fbf0" text-anchor="middle"><g stroke="#dcebbb" stroke-width="2.8" fill="none"><path d="M80 90h82m-11 -9 11 9-11 9M247 90h82m-11 -9 11 9-11 9"/></g><g fill="#2a5147" stroke="#82a08f"><circle cx="40" cy="90" r="33"/><circle cx="205" cy="90" r="33"/><circle cx="370" cy="90" r="33"/></g><g font-size="34" font-family="Georgia,serif"><text x="40" y="101">85</text><text x="205" y="101" font-style="italic">b</text><text x="370" y="101" font-style="italic">a</text></g><g fill="#ffce8a"><text x="122" y="68">−60%</text><text x="287" y="68">+50%</text></g></svg><div class="system-choices"><span><b>A</b> 19</span><span><b>B</b> 41</span><span><b>C</b> 51</span><span><b>D</b> 71</span></div></div><ol>
    <li id="guide-variables" tabindex="-1"><div><h3>Start with the known amount.</h3><p>Read the second sentence first. You need the value of <i>b</i> before you can find <i>a</i>.</p></div><div class="square-math">85 → <i>b</i> → <i>a</i></div></li>
    <li id="guide-fill" tabindex="-1"><div><h3>Find the share left.</h3><p>Imagine the whole bar cut into ten equal pieces. Remove six pieces. Four remain.</p></div><div class="square-math">100% − 60% = 40%</div></li>
    <li id="guide-equal" tabindex="-1"><div><h3>Calculate <i>b</i>.</h3><p>Keep 40% of 85. Check that the 34 you keep and the 51 you remove add to 85.</p></div><div class="square-math"><i>b</i> = 0.40 × 85 = 34</div></li>
    <li id="guide-substitute" tabindex="-1"><div><h3>Identify the new whole.</h3><p>The first sentence compares <i>a</i> with <i>b</i>. The increase is half of 34.</p></div><div class="square-math">0.50 × 34 = 17</div></li>
    <li id="guide-solve" tabindex="-1"><div><h3>Add the increase.</h3><p>Keep the full 34 and add 17. You now have 150% of the new whole.</p></div><div class="square-math"><i>a</i> = 34 + 17 = 51</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check both changes.</h3><p>Combine the multipliers. You finish with 60% of the original amount, so the overall decrease is 40%.</p></div><div class="square-math">0.40 × 1.50 = 0.60</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>C. 51</strong>. The amount you removed was also 51. Can you explain what each 51 means?</p></div>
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
  <p>Test all four pairs of percent changes. Hold the decrease at 60% and move the increase from 50% to 100%. Which bar stays the same?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>A store discounts an $80 jacket by 25%. It then raises the sale price by 20%. Find the sale price, the final price and the overall percent change from the original price.</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Successive-Percent-Changes-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Successive-Percent-Changes-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>After a 25% discount, you pay 75% of $80. The sale price is <strong>0.75 × $80 = $60</strong>.</p>
    <p>The increase is 20% of $60, or $12. The final price is <strong>$60 + $12 = $72</strong>.</p>
    <p>The price fell by $8 from $80. Since $8 ÷ $80 = 0.10, the overall change is a <strong>10% decrease</strong>.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-variables">Steps 1–2</a> · How much of 85 remains?</li>
    <li><a href="#guide-equal">Steps 3–4</a> · Which amount is the new whole?</li>
    <li><a href="#guide-solve">Steps 5–6</a> · Why do we get 51 twice?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Successive-Percent-Changes-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a bar graph showing both changes.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Successive-Percent-Changes-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Successive-Percent-Changes-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a new pair of percent changes.</p>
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
