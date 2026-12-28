---
layout: project-story
order: 3.5
wide: true
card_title: "Completing the square"
card_description: "Why can 3x² − 6x equal −3 but never −4? Watch the example, test your prediction on a graph, and try a new equation on your own."
title: "Completing the Square"
description: "Find the lowest value of 3x² − 6x. Use it to explain when the equation 3x² − 6x = t has no real solutions and when it has exactly one."
category: "Instructional design"
medium: "Video and interactive lesson"
asset: "completing-the-square.webp"
alt: "The equation 3x² − 6x = t beside a parabola with vertex (1, −3). The line t = −4 lies below it."
sample_url: "/projects/completing-the-square/#start"
sample_label: "Start the Lesson"
lesson_url: "/completing-the-square/"
permalink: /projects/completing-the-square/
---

<section id="start" class="square-start" aria-labelledby="start-heading" tabindex="-1">
  <p class="kicker">01 <span class="sep">/</span> High school algebra</p>
  <h2 id="start-heading">How to use this lesson</h2>
  <p>Grab a pencil and paper. Make a prediction, then use the video and guide to check it. Practice at your own pace, then put your notes away for the exit ticket. Finish by reviewing your answers and downloading the notes.</p>
  <div class="square-prompt">
    <div>
      <p class="kicker">Before you watch</p>
      <p>Which value of <i>t</i> gives no real solutions? Write down your choice and one reason.</p>
    </div>
    <div>
      <p class="square-math">3<i>x</i>² − 6<i>x</i> = <i>t</i></p>
      <p class="square-choices"><span>A) −4</span><span>B) −3</span><span>C) −1</span><span>D) 1</span></p>
    </div>
  </div>
  <div class="square-check">
    <div class="square-row"><h3>Lesson checklist</h3><span id="square-count" role="status"></span></div>
    <progress id="square-progress" aria-label="Lesson checklist progress" max="7" value="0" hidden></progress>
    <ul id="square-tasks">
      <li><label><input type="checkbox" value="predict">Make a prediction and explain it.</label></li>
      <li><label><input type="checkbox" value="watch">Watch the first four minutes.</label><a href="#video">Video</a></li>
      <li><label><input type="checkbox" value="guide">Work through the six steps.</label><a href="#guide">Guide</a></li>
      <li><label><input type="checkbox" value="practice">Try the interactive questions.</label><a href="#practice">Practice</a></li>
      <li><label><input type="checkbox" value="graph">Test −4, −3, and −1 on the graph.</label><a href="{{ page.lesson_url | relative_url }}#graph">Graph</a></li>
      <li><label><input type="checkbox" value="exit">Complete the exit ticket on your own.</label><a href="#exit">Exit ticket</a></li>
      <li><label><input type="checkbox" value="review">Review your answers and save the notes.</label><a href="#resources">Resources</a></li>
    </ul>
    <div class="square-row"><span id="square-save">Check each box as you go.</span><button id="square-reset" type="button" hidden>Reset checklist</button></div>
  </div>
</section>

<figure id="video" class="lesson-video lesson-example" tabindex="-1">
  <h2 class="kicker" id="review-video">02 <span class="sep">/</span> Watch the video</h2>
  <p id="square-timing">Pause at 4:00 when the new equation appears. Save the last minute for after the exit ticket.</p>
  <video controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Completing the square, a five-minute worked example with on-screen text"
         aria-describedby="square-timing film-caption"
         poster="{{ '/assets/portfolio/completing-the-square-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}">Open the video</a>
  </video>
  <figcaption id="film-caption"><span>5 min · On-screen text only</span><a href="#guide">Go to the six steps ↓</a></figcaption>
  <div id="square-stop" role="status" hidden>Paused at 4:00. Work through the guide below. If you’ve finished the exit ticket, <a href="#resources">review the final minute</a>.</div>
</figure>

<section id="guide" class="square-guide" aria-labelledby="guide-heading" tabindex="-1">
  <p class="kicker">03 <span class="sep">/</span> Step-by-step guide</p>
  <h2 id="guide-heading">When are there no real solutions?</h2>
  <p>Start with <span class="square-math">3<i>x</i>² − 6<i>x</i> = <i>t</i></span>. Write each step on paper before you check the equation. Where does the 1 come from in step 3?</p>
  <ol>
    <li>
      <div><h3>Divide every term by 3.</h3><p>Make the coefficient of <i>x</i>² equal to 1. Divide the right side by 3, too.</p></div>
      <div class="square-math">3<i>x</i>²/3 − 6<i>x</i>/3 = <i>t</i>/3<br><i>x</i>² − 2<i>x</i> = <i>t</i>/3</div>
    </li>
    <li>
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
    <li>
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

<div class="lesson-practice">
  <section id="practice" aria-labelledby="practice-heading">
    <h2 id="practice-heading" class="kicker">04 <span class="sep">/</span> Interactive lesson</h2>
    <p>Choose an answer and read the feedback. Select <strong>Explore</strong>, then <strong>Next</strong>. On the graph, move the line to −4, −3, and −1. Count the intersections each time.</p>
    <a class="text-link" href="{{ page.lesson_url | relative_url }}">Start practicing →</a>
  </section>
  <section id="exit" aria-labelledby="exit-heading">
    <h2 id="exit-heading" class="kicker">05 <span class="sep">/</span> Exit ticket</h2>
    <p>Set your notes aside. Try <span class="square-math"><i>x</i>² − 4<i>x</i> = <i>k</i></span> on your own. Answer three questions, then select <strong>See results</strong>. Explain why the boundary gives one solution.</p>
    <a class="text-link" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket →</a>
  </section>
</div>

<section id="resources" class="square-resources" aria-labelledby="resources-heading" tabindex="-1">
  <p class="kicker">06 <span class="sep">/</span> Review and downloads</p>
  <h2 id="resources-heading">Check your reasoning</h2>
  <p>Finished all three questions? Compare your work with the final minute of the video. If you missed a step, try it again and explain what changed.</p>
  <a id="square-review" class="button" href="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}#t=240">Watch the final minute</a>
  <div class="square-downloads">
    <div>
      <h3><a download href="{{ page.lesson_url | relative_url }}Completing-the-Square-Lesson-Notes.pdf">Download lesson notes <span aria-hidden="true">↓</span></a></h3>
      <p>Student checklist, six worked steps, and a graph of the original equation.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
    <div>
      <h3><a download href="{{ page.lesson_url | relative_url }}Completing-the-Square-Exit-Ticket.pdf">Download exit ticket <span aria-hidden="true">↓</span></a></h3>
      <p>Write or type your answers on page 1. Turn to page 2 for solutions and another problem.</p>
      <small>Fillable PDF · 2 pages</small>
    </div>
  </div>
  <a class="text-link" href="#start">Return to your checklist ↑</a>
</section>

<script src="{{ page.lesson_url | relative_url }}guide.js" defer></script>

<p class="kicker lesson-case" id="case-study" tabindex="-1">07 <span class="sep">/</span> Instructional design case study</p>

## What makes −3 different from −4?

A student who knows that a real square cannot be negative might assume the same is true of 3x² − 6x. I ask students to predict an answer, then substitute *x* = 1. If the expression can reach −3, how much lower can it go?

## Where does the 1 come from?

I show the division by 3 under every term, including the *t* on the right. Then I slow down at a common source of confusion. Students halve −2 and square the result to get 1. They add 1 to both sides, then rewrite the left side as (x − 1)². Expanding that square shows why they only need to add 1 once.

## How can students check their reasoning?

Students move a horizontal line from −4 to −3. When the line just touches the curve, the single point of contact gives them a value of *x* to substitute into the original equation. That check explains why the inequality must be strict.

## Why pause at four minutes?

The final minute works through the exit ticket. I pause the video before that explanation so students can try the new equation, x² − 4x = k, independently. They complete the square, identify the values of *k* that rule out real solutions, and explain why the boundary gives one solution.

Students can then compare their reasoning with the video or the worked answers. The last problem in the exit ticket PDF changes the sign of the middle term. It asks students to apply the same method to a different equation.
