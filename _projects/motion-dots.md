---
layout: "project-story"
order: 4.5
wide: true
card_title: "Reading a Particle Model"
card_description: "How can a row of dots show that a car is speeding up? I slow down a two-second animation so students can compare the distance the car covers between ticks of the clock."
title: "Reading a Particle Model"
description: "How can a row of dots show that a car is speeding up? I slow down a two-second animation so students can compare the distance the car covers between ticks of the clock."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video"
asset: "motion-dots.jpg"
alt: "A row of dots spreads out to the right. A bracket under a later gap is longer than the bracket under an earlier one."
sample_url: "/projects/motion-dots/#video"
sample_label: "Watch the animation"
video_label: "Reading a Particle Model — How can a row of dots show that a car is speeding up?"
video_src: "/assets/portfolio/motion-dots.mp4"
video_poster: "/assets/portfolio/motion-dots-poster.jpg"
video_caption: "2 sec · Silent animation"
drive_id: "1cvVmdlVcxUq-NOuW3eGjebFRVDQWYAN_"
permalink: "/projects/motion-dots/"
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will use equal time intervals to compare average velocities and estimate acceleration from three positions.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">Reading motion dots</h2>
<p>Each dot marks a position at the next tick of a clock. Label three consecutive positions x₀, x₁ and x₂. Let h be the time between ticks. The numbers below are a separate example. The animation has no distance scale.</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Compare adjacent gaps</h3><div class="line"><span class="no">1</span><div>Measure the first displacement.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>d</mi><mn>1</mn></msub><mo>=</mo><msub><mi>x</mi><mn>1</mn></msub><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></math></div></div><div class="line"><span class="no">2</span><div>Measure the next displacement.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>d</mi><mn>2</mn></msub><mo>=</mo><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub></mrow></math></div></div><div class="line"><span class="no">3</span><div>Divide the first gap by the tick interval.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>u</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><msub><mi>d</mi><mn>1</mn></msub></mrow><mrow><mi>h</mi></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">4</span><div>Use the same interval for the next gap.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>u</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><msub><mi>d</mi><mn>2</mn></msub></mrow><mrow><mi>h</mi></mrow></mfrac></mrow></math></div></div></section>
<section><h3>Compare velocities</h3><div class="line"><span class="no">5</span><div>Find the change in average velocity.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>u</mi><mo>=</mo><msub><mi>u</mi><mn>2</mn></msub><mo>−</mo><msub><mi>u</mi><mn>1</mn></msub></mrow></math></div></div><div class="line"><span class="no">6</span><div>Substitute the two gaps.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>u</mi><mo>=</mo><mfrac><mrow><msub><mi>d</mi><mn>2</mn></msub><mo>−</mo><msub><mi>d</mi><mn>1</mn></msub></mrow><mrow><mi>h</mi></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">7</span><div>Assume acceleration is constant.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><mi>u</mi></mrow><mrow><mi>h</mi></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">8</span><div>Combine the denominators.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>d</mi><mn>2</mn></msub><mo>−</mo><msub><mi>d</mi><mn>1</mn></msub></mrow><mrow><msup><mi>h</mi><mn>2</mn></msup></mrow></mfrac></mrow></math></div></div></section>
<section><h3>Write the result in terms of position</h3><div class="line"><span class="no">9</span><div>Expand the difference of the two gaps.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><msub><mi>x</mi><mn>0</mn></msub></mrow><mrow><msup><mi>h</mi><mn>2</mn></msup></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">10</span><div>Try 0 m, 2 m and 6 m at one-second intervals.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mo>(</mo><mn>6</mn><mo>−</mo><mn>4</mn><mo>+</mo><mn>0</mn><mo>)</mo><mtext> m</mtext></mrow><mrow><mn>1</mn><mtext> s²</mtext></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">11</span><div>The second gap is 2 m longer.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mn>2</mn><mtext> m/s²</mtext></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; The two interval averages belong at their midpoints. With constant acceleration, their difference divided by h gives the exact acceleration. Otherwise it is an estimate.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/motion-dots.pdf' | relative_url }}">Open the one-page worked example (PDF)</a></p>
</section>


{% include narrated-clip.html %}

<p><a class="text-link" href="../atwood-cart-acceleration/">Use distance and time to measure a cart’s acceleration</a></p>

<section class="case-rationale" aria-labelledby="design-rationale">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>
  <h3>Why replay two seconds of motion?</h3>
  <p>On the first pass, I ask students to watch the car. On the second pass, I ask them to ignore the car and compare two neighboring gaps. The row of dots gives them a record they can still read after the car has left the screen.</p>
  <h3>What can the dots tell us on their own?</h3>
  <p>The dots spread out, so the car travels farther during each equal interval. To put numbers on that observation we need a scale and a clock. I introduce a separate set of measured positions in the worked example so the source of every number is clear.</p>
</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A cart passes the 1 m, 4 m and 9 m marks at one-second intervals. Find its average velocity in each interval. Assuming constant acceleration, how fast is the velocity changing?</p>
  <h3 class="kicker">What I’d look for</h3>
  <p>The two displacements are 3 m and 5 m. The average velocities are <strong>3 m/s and 5 m/s</strong>. The midpoints of the intervals are one second apart, so the acceleration is <strong>2 m/s²</strong>.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
