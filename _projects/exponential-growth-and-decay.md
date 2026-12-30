---
layout: project-story
order: 0.75
wide: true
card_title: "Exponential Growth and Decay"
card_description: "A patch of pond plants grows by 20%, then shrinks by 20%. Is it back to its original size? Compare two graphs to see what changes each week."
title: "Exponential Growth and Decay"
description: "If a patch of pond plants grows by 20% and then shrinks by 20%, will it cover the same area? I ask students to predict the result, test it with an equation and compare the graph with a fixed change of 20 square meters."
category: "Instructional design"
course: "High school algebra"
medium: "Interactive lesson · Instructional video"
asset: "exponential-growth-and-decay-cover.svg"
alt: "Two graphs compare a weekly change of 20% with a weekly change of 20 square meters."
sample_url: "/projects/exponential-growth-and-decay/#start"
sample_label: "Start the Lesson"
lesson_url: "/exponential-growth-and-decay/"
permalink: /projects/exponential-growth-and-decay/
---

<link rel="stylesheet" href="{{ page.lesson_url | relative_url }}checklist.css?v=9">

<noscript><p>Turn on JavaScript to start the lesson and save your checkmarks.</p></noscript>
<div id="sq-bar" tabindex="-1" hidden>
  <div>
    <p id="sq-position" class="kicker"></p>
    <h1>Exponential Growth and Decay</h1>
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
    <p>By the end of this lesson, I can find the area of a patch of pond plants after a 20% increase and a 20% decrease. I can use an equation and a graph to explain whether the two changes cancel.</p>
    <figure class="sq-objective-graph">
    <svg viewBox="0 0 400 216" role="img" aria-label="A patch of 100 square meters grows by one fifth. The second week starts with the larger patch. Which area will lose one fifth?">
      <g fill="#17483b"><rect x="24" y="60" width="94" height="100"/><rect x="155" y="60" width="94" height="100"/></g>
      <rect x="155" y="40" width="94" height="20" fill="#98500d"/>
      <path d="M24 80h94M24 100h94M24 120h94M24 140h94M155 80h94M155 100h94M155 120h94M155 140h94M155 60h94" stroke="#cbdac1"/>
      <path d="M124 105h24m-8-6 8 6-8 6M256 105h24m-8-6 8 6-8 6" fill="none" stroke="#17483b" stroke-width="2"/>
      <g font-family="Georgia,serif" font-size="20" text-anchor="middle" fill="#15352f"><text x="71" y="45">100 m²</text><text x="202" y="29">+20%</text><text x="330" y="29">−20%</text><text x="330" y="121" font-size="62" fill="#98500d">?</text><text x="71" y="190">Start</text><text x="202" y="190">Week 1</text><text x="330" y="190">Week 2</text></g>
    </svg>
    <figcaption>Each green strip represents one fifth of the original patch. <strong>Which area should you divide into fifths for week 2?</strong></figcaption></figure>
  </section>
  <section hidden aria-labelledby="success-criteria">
    <h2 class="kicker" id="success-criteria">Success Criteria</h2>
    <ul><li>I can identify the starting area for each week.</li>
    <li>I can turn a percentage increase or decrease into a multiplier.</li>
    <li>I can use an exponent to model the same percentage change over several weeks.</li>
    <li>I can explain why the two graphs end at different heights.</li></ul>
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
        <a id="task-graph" href="{{ page.lesson_url | relative_url }}#graph"><span>Compare 1, 2 and 4 weeks per phase.</span><span aria-hidden="true">→</span></a>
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
  <div><h3 class="kicker" id="prediction-heading">Make a Prediction</h3><p>A patch of aquatic plants covers 100 m² of a pond. During the first week, its area increases by 20%. During the second week, its area decreases by 20%. <strong>What area do the plants cover after two weeks?</strong></p></div>
  <div class="pond-choices"><span><b>A</b> 80 m²</span><span><b>B</b> 96 m²</span><span><b>C</b> 100 m²</span><span><b>D</b> 104 m²</span></div>
  <p class="square-reason">Before calculating, choose an answer. Write down one reason for your prediction, then mark this step complete.</p>
</div>
</section>
<div hidden class="sq-local" data-activity="predict"></div>

<figure id="video" hidden class="lesson-video lesson-example" tabindex="-1" aria-label="Worked example">
  <video id="review-video" controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Exponential Growth and Decay, a worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/exponential-growth-and-decay-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/exponential-growth-and-decay.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/exponential-growth-and-decay.mp4' | relative_url }}#t=0,240">Open the worked example</a>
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
      <li><button type="button" data-time="20" aria-controls="review-video"><span>0:20</span>Identify the starting area</button></li>
      <li><button type="button" data-time="40" aria-controls="review-video"><span>0:40</span>Convert the percentage</button></li>
      <li><button type="button" data-time="60" aria-controls="review-video"><span>1:00</span>Build the growth factor</button></li>
      <li><button type="button" data-time="80" aria-controls="review-video"><span>1:20</span>Find the area after week 1</button></li>
      <li><button type="button" data-time="100" aria-controls="review-video"><span>1:40</span>Build the decay factor</button></li>
      <li><button type="button" data-time="120" aria-controls="review-video"><span>2:00</span>Check the prediction</button></li>
      <li><button type="button" data-time="140" aria-controls="review-video"><span>2:20</span>Repeat the multiplier</button></li>
      <li><button type="button" data-time="165" aria-controls="review-video"><span>2:45</span>Compare the two models</button></li>
      <li><button type="button" data-time="190" aria-controls="review-video"><span>3:10</span>Write a rule for both phases</button></li>
      <li><button type="button" data-time="215" aria-controls="review-video"><span>3:35</span>Connect the factors to algebra</button></li>
      <li><button type="button" data-time="240" aria-controls="review-video" disabled aria-describedby="chapter-lock"><span>4:00</span>Review the exit ticket</button></li>
    </ol>
    <p id="chapter-lock">Mark the exit ticket complete in Step 6 to unlock the final minute.</p>
  </details>
</figure>
<div hidden class="sq-local" data-activity="watch"></div>

<section hidden id="case-study" style="scroll-margin-top: 16rem" class="case-rationale" aria-labelledby="case-question" markdown="1">
  <div class="square-prompt" role="group" aria-labelledby="case-question">
  <div><h2 class="kicker" style="color:var(--mint)" id="case-question">The student question</h2><p>A patch of aquatic plants covers 100 m² of a pond. During the first week, its area increases by 20%. During the second week, its area decreases by 20%. <strong>What area do the plants cover after two weeks?</strong></p></div>
  <div class="pond-choices"><span><b>A</b> 80 m²</span><span><b>B</b> 96 m²</span><span><b>C</b> 100 m²</span><span><b>D</b> 104 m²</span></div>
  <p class="square-reason"><strong>Learning objective</strong> &nbsp; Find the area after both changes and use an equation and a graph to explain why the percentages don’t cancel.</p>
</div>

  <p class="kicker">5-minute instructional video · On-screen text only</p>

  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

  <h3>Why don’t equal percentages cancel?</h3>
  <p>“We gained 20 and lost 20” is a good argument if both numbers measure square meters. I start with 100 m² because the first week makes that argument look right. Before students calculate the second change, I ask them to circle the area they’re taking 20% of.</p>
  <h3>Why use multipliers?</h3>
  <p>Students can reach 96 m² by adding 20 and subtracting 24. I use that calculation as a check. Then I ask what happens if the plants grow for four weeks. Writing 1.20 four times gives students a reason to use an exponent.</p>
  <h3>Why compare graphs?</h3>
  <p>I plot the student’s original idea alongside the percentage model. Both start at 100 m² and reach 120 m² in week 1. The first place they separate tells us when the starting area matters. I ask students to predict where each graph will finish before they move the slider.</p>
  <h3>Why change the context on the exit ticket?</h3>
  <p>In the pond problem, 20% of the starting area happens to be 20 m². A copier that reduces a 200 cm² image by 10% removes that coincidence. I pause the video at four minutes so students can work out the new problem before they see the solution.</p>
  <h3 class="kicker">Exit Ticket</h3>
  <p>Students identify the fraction of the image that remains, choose a model for three passes and calculate the final area. They can revise their answers before submitting all three together.</p>
  <h3 id="look-for" class="kicker">What I’d Look For</h3>
  <p>Can the student point to the 120 m² patch and explain why the loss is 24 m²? Can they tell me what the 0.90 and the exponent each mean in the copier model?</p>
  <p>If a student gets 140 cm², I’d ask them to write the area on the back of each copy. How much is 10% of the first copy? Is that still 20 cm²?</p>
  <div class="actions"><a class="button" href="#start">Start the Lesson</a></div>
</section>

<section id="guide" hidden class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <h2 class="kicker" id="guide-heading">Guided Practice</h2>
  <h3 class="square-question">Twenty percent of what?</h3>
  <p>Start with 100 m². Write each step on paper before checking the calculation.</p><ol>
    <li id="guide-base" tabindex="-1"><div><h3>Identify the starting area.</h3><p>The plants cover 100 square meters. This is the whole area we use to calculate the first change.</p></div><div class="square-math">Week 0 · 100 m²</div></li>
    <li id="guide-rate" tabindex="-1"><div><h3>Convert the percentage.</h3><p>Twenty percent means 20 out of every 100. Divide by 100 to get the decimal rate.</p></div><div class="square-math">20% = 20/100<br>= 0.20</div></li>
    <li id="guide-growth" tabindex="-1"><div><h3>Build the growth factor.</h3><p>Keep the original area and add 20% of it. The 1 stands for the whole patch.</p></div><div class="square-math">100% + 20% = 120%<br>1 + 0.20 = 1.20</div></li>
    <li id="guide-week" tabindex="-1"><div><h3>Find the new starting area.</h3><p>Multiply by the growth factor. Circle your answer. You’ll use it as the whole for the second week.</p></div><div class="square-math">100 × 1.20<br>= 120 m²</div></li>
    <li id="guide-decay" tabindex="-1"><div><h3>Build the decay factor.</h3><p>Losing 20% leaves 80%. This time the loss is 20% of 120 m². How many square meters is that?</p></div><div class="square-math">1 − 0.20 = 0.80<br>120 × 0.20 = 24</div></li>
    <li id="guide-verify" tabindex="-1"><div><h3>Check the area two ways.</h3><p>Multiply by the fraction that remains. Check by subtracting the loss from the area at the start of week 2.</p></div><div class="square-math">120 × 0.80 = 96<br>120 − 24 = 96</div></li>
  </ol>
  <div class="square-result"><h3>Check your prediction</h3><p>The answer is <strong>B. 96 m²</strong>. The patch gains 20 m² and loses 24 m². For <i>n</i> weeks of growth followed by <i>n</i> weeks of decay, the area in square meters is 100(1.20)<sup>n</sup>(0.80)<sup>n</sup> = 100(0.96)<sup>n</sup>.</p><p>For any decimal rate <i>r</i> between 0 and 1, (1 + <i>r</i>)(1 − <i>r</i>) = 1 − <i>r</i>². At 20%, that leaves 96% after one week of each change.</p></div>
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
  <p>Compare a 20% change with a change of 20 m² each week. Try 1, 2 and 4 weeks of growth, each followed by the same number of weeks of decay. Which graph returns to 100 m²?</p>
  <a class="text-link" href="{{ page.lesson_url | relative_url }}#graph">Explore the graph →</a>
</section>
<div hidden class="sq-local" data-activity="graph"></div>

<section id="exit" hidden class="case-ticket square-ticket" aria-labelledby="exit-heading" tabindex="-1">
  <h2 id="exit-heading" class="kicker">Exit Ticket</h2>
  <p id="square-reminder" role="status" hidden>Finish the exit ticket to watch the final minute. You can complete it online or on paper.</p>
  <p>Answer online, on paper, or in the fillable PDF. You can revise your answers. Set your notes aside and try the problem on your own.</p>
  <p>A copier reduces the printed area by 10% on each pass. The original image covers 200 cm². Each new copy goes through the copier again. What area remains after three passes?</p>
  <div class="actions">
    <a class="button" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket</a>
    <a class="text-link" download href="{{ page.lesson_url | relative_url }}Exponential-Growth-and-Decay-Questions.pdf">Download questions (PDF)</a></div>
  <div id="square-pending">
    <p>Online, select <strong>See results</strong> after answering all three questions. If you worked on paper or in the PDF, confirm below. You can mark Step 6 complete regardless of your score.</p>
    <noscript><p>After you finish, <a href="{{ page.lesson_url | relative_url }}Exponential-Growth-and-Decay-Exit-Ticket.pdf#page=2">review the worked answers on page two</a>.</p></noscript>
    <button id="square-paper" type="button" class="text-link" hidden>I’ve completed all three questions</button>
  </div>
  <div id="square-solution" tabindex="-1" hidden>
    <h3 class="kicker">Worked Answer</h3>
    <p>Each copy keeps 100% − 10% = 90% of the previous area. The multiplier is <strong>0.90</strong>.</p>
    <p>After <i>n</i> passes, the area in cm² is <strong>200(0.90)<sup>n</sup></strong>. For three passes, multiply by 0.90 three times.</p>
    <p>The areas go from 200 to 180 to 162 to <strong>145.8 cm²</strong>. Check the last pass by subtracting 10% of 162, or 16.2, from 162.</p>
    <a id="square-review" class="button" href="#review-video">Watch the final minute</a>
  </div>
</section>
<div hidden class="sq-local" data-activity="exit"></div>

<section id="guided-review" hidden class="square-practice" aria-labelledby="guided-review-heading" tabindex="-1">
  <h2 class="kicker" id="guided-review-heading">Review the Guided Practice</h2>
  <p>Compare your exit ticket with the original example. Choose one step you found difficult, try it again on paper, and explain why it works.</p>
  <ul class="square-review-links">
    <li><a href="#guide-base">Steps 1–2</a> · What does the percentage describe?</li>
    <li><a href="#guide-growth">Steps 3–4</a> · Why is the growth factor greater than 1?</li>
    <li><a href="#guide-decay">Steps 5–6</a> · Why is the second change larger than the first?</li>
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
      <h3><a download href="{{ page.lesson_url | relative_url }}Exponential-Growth-and-Decay-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Nine linked activities, six worked steps and a graph comparing both models.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div id="square-questions-pdf">
      <h3><a download href="{{ page.lesson_url | relative_url }}Exponential-Growth-and-Decay-Questions.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers. <a href="#square-pending">Confirm you’re finished</a> to see the answer key and follow-up problem.</p>
      <small>Fillable PDF · 1 page</small>
    </div>
    <div id="square-key-pdf" hidden>
      <h3><a download href="{{ page.lesson_url | relative_url }}Exponential-Growth-and-Decay-Exit-Ticket.pdf">Download exit ticket and key <span aria-hidden="true">↓</span></a></h3>
      <p>Compare your reasoning with the worked answers, then try a copier that enlarges the image.</p>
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
