---
layout: "project-story"
order: 8.5
wide: true
card_title: "Measuring Atwood Acceleration in Pivot"
card_description: "How can you measure a cart’s acceleration with just a distance and a time? I pair a short Pivot recording with the position equation and ask students to justify each term they remove."
title: "Measuring Atwood Acceleration in Pivot"
description: "How can you measure a cart’s acceleration with just a distance and a time? I pair a short Pivot recording with the position equation and ask students to justify each term they remove."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video · Pivot video lab"
asset: "atwood-cart-acceleration.jpg"
alt: "Two views of a cart on a track mark the release point on the right and the finish on the left, separated by distance d."
sample_url: "/projects/atwood-cart-acceleration/#video"
sample_label: "Watch the video"
video_label: "Measuring Atwood Acceleration in Pivot — How can you measure a cart’s acceleration with just a distance and a time?"
video_src: "/assets/portfolio/atwood-cart-acceleration.mp4"
video_poster: "/assets/portfolio/atwood-cart-acceleration-poster.jpg"
video_caption: "11 sec · On-screen text only"
drive_id: "1kRQWXLj_W_sGrgeVQ9MjuuHeO7g3dBG7"
permalink: "/projects/atwood-cart-acceleration/"
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will derive an acceleration formula for a cart released from rest and use it to check a measurement.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">From rest to acceleration</h2>
<p>Start the clock at release and set the initial position to zero. Call the cart’s direction of motion positive. The distance traveled is d. Assume constant acceleration. Track the same point on the cart at the start and finish.</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Write the position model</h3><div class="line"><span class="no">1</span><div>Start with uniform acceleration.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math></div></div><div class="line"><span class="no">2</span><div>Choose the release point as the origin.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn></mrow></math></div></div><div class="line"><span class="no">3</span><div>Use the release condition.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn></mrow></math></div></div><div class="line"><span class="no">4</span><div>Name the positive displacement.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>=</mo><mi>d</mi></mrow></math></div></div></section>
<section><h3>Isolate acceleration</h3><div class="line"><span class="no">5</span><div>Remove the zero terms.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math></div></div><div class="line"><span class="no">6</span><div>Multiply both sides by two.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>d</mi><mo>=</mo><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math></div></div><div class="line"><span class="no">7</span><div>Divide both sides by elapsed time squared.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mrow><mn>2</mn><mi>d</mi></mrow><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow></mfrac><mo>=</mo><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">8</span><div>Read the units from distance and time.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mrow><mtext>m</mtext></mrow><mrow><mtext>s²</mtext></mrow></mfrac><mo>=</mo><mtext>m·s⁻²</mtext></mrow></math></div></div></section>
<section><h3>Test with a sample run</h3><div class="line"><span class="no">9</span><div>Write the result with acceleration on the left.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>d</mi></mrow><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">10</span><div>Try a distance of 0.80 m in 2.0 s.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mo>(</mo><mn>0.80</mn><mtext> m</mtext><mo>)</mo></mrow><mrow><mo>(</mo><mn>2.0</mn><mtext> s</mtext><mo>)</mo><mo>²</mo></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">11</span><div>Evaluate the quotient.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mn>0.40</mn><mtext> m/s²</mtext></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; The cart must start from rest. A push adds an initial-velocity term, so using 2d/t² alone would overestimate the acceleration for a forward push.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/atwood-cart-acceleration.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../atwood-table-system/">Predict the acceleration from the forces on the two blocks</a></p>

<section class="case-rationale" aria-labelledby="design-rationale">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>
  <h3>What do the zeros mean?</h3>
  <p>I pause at the release frame. A student can put the zero mark anywhere along the track. The cart’s initial velocity is a different matter. We have to watch the release to decide whether the cart started from rest.</p>
  <h3>Why time the same point on the cart?</h3>
  <p>At quarter speed, students can use the front edge of the cart for both readings. I ask what would happen if they timed the front edge at the start and the back edge at the finish. The extra cart length would change the distance used in the calculation.</p>
</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A cart travels 0.90 m from rest in 1.5 s with constant acceleration. Find its acceleration. Could you use the same shortcut if you gave the cart a push?</p>
  <h3 class="kicker">What I’d look for</h3>
  <p>Using twice the distance divided by time squared gives 1.80/2.25 = <strong>0.80 m/s²</strong>. A push gives the cart an initial velocity. Students need to include the displacement due to that velocity before solving for acceleration.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
