---
layout: "project-story"
order: 8.4
card_title: "Finding Tension Between Two Hanging Masses"
card_description: "How can the same string lift one block while the other block falls? I place the two force diagrams side by side so students can compare one tension with two different weights."
title: "Finding Tension Between Two Hanging Masses"
description: "How can the same string lift one block while the other block falls? I place the two force diagrams side by side so students can compare one tension with two different weights."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video · Animation"
asset: "atwood-vertical-two-blocks.jpg"
alt: "Both upward tension arrows have the same length. The heavier block’s weight exceeds tension and the lighter block’s weight is smaller."
sample_url: "/projects/atwood-vertical-two-blocks/#video"
sample_label: "Watch the animation"
video_label: "Finding Tension Between Two Hanging Masses — How can the same string lift one block while the other block falls?"
video_src: "/assets/portfolio/atwood-vertical-two-blocks.mp4"
video_poster: "/assets/portfolio/atwood-vertical-two-blocks-poster.jpg"
video_caption: "8 sec · On-screen text only"
drive_id: "1Vt02ihkA-lIgLMrwBobkiV9V095JXROB"
permalink: "/projects/atwood-vertical-two-blocks/"
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will find the tension between two hanging blocks and explain why its magnitude lies between their weights.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">Following the tension</h2>
<p>Block 1 is heavier. Take down as positive for block 1 and up for block 2. A single light, taut string passes over an ideal pulley. The upward arrow has the same length in both diagrams. Compare it with each block’s weight.</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Keep both tension terms</h3><div class="line"><span class="no">1</span><div>Write Newton’s law for the heavier block.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi><mo>−</mo><mi>T</mi><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">2</span><div>Solve for the upward pull.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mo>(</mo><mi>g</mi><mo>−</mo><mi>a</mi><mo>)</mo></mrow></math></div></div><div class="line"><span class="no">3</span><div>Write Newton’s law for the lighter block.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mi>g</mi><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">4</span><div>Solve for the same pull.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mo>(</mo><mi>g</mi><mo>+</mo><mi>a</mi><mo>)</mo></mrow></math></div></div></section>
<section><h3>Eliminate tension</h3><div class="line"><span class="no">5</span><div>Add the two original equations.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mi>g</mi><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mi>a</mi><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">6</span><div>Factor both sides.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><mi>g</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">7</span><div>Divide by the total mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><mi>g</mi></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">8</span><div>Return to the lighter block.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mo>(</mo><mi>g</mi><mo>+</mo><mi>a</mi><mo>)</mo></mrow></math></div></div></section>
<section><h3>Substitute and simplify</h3><div class="line"><span class="no">9</span><div>Use a common denominator for g and a.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mi>g</mi><mo>(</mo><mn>1</mn><mo>+</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mo>)</mo></mrow></math></div></div><div class="line"><span class="no">10</span><div>Combine the numerators.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub><mi>g</mi></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">11</span><div>Check the direction of each net force.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>2</mn></msub><mi>g</mi><mo>&lt;</mo><mi>T</mi><mo>&lt;</mo><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; A tension greater than the lighter weight lifts block 2. That same tension is smaller than the heavier weight, so block 1 accelerates down.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/atwood-vertical-two-blocks.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../atwood-vertical-system/">Compare the whole-system calculation</a></p>

<section class="case-rationale" aria-labelledby="design-rationale">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>
  <h3>Can we put bounds on the answer first?</h3>
  <p>Before doing any algebra, I ask students to draw an upward arrow that can do two jobs. It has to be long enough to accelerate the lighter block up and short enough to let the heavier block accelerate down. That sketch gives a range for the final answer.</p>
  <h3>Why write two equations?</h3>
  <p>Each block has its own positive direction in the animation. I have students explain the sign of each tension term by pointing at its arrow. They can then substitute their acceleration back into either equation and compare the two values.</p>
</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A 5 kg block accelerates down at 2.5 m/s² as a 3 kg block accelerates up. Find the tension from each diagram. Use g = 10 m/s².</p>
  <h3 class="kicker">What I’d look for</h3>
  <p>For the heavier block, 50 − 5(2.5) gives <strong>37.5 N</strong>. For the lighter block, 30 + 3(2.5) gives the same value. It falls between 30 N and 50 N, as the arrows predict.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
