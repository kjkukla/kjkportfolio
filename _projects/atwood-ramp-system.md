---
layout: project-story
order: 7
card_title: "Atwood’s Machine on a Ramp"
card_description: "Which way will the blocks move? In this four-second animation, I treat both blocks as one system so my AP Physics 1 students can see which forces compete."
title: "Atwood’s Machine on a Ramp"
description: "A hanging block pulls a second block up a 20° ramp. I use the motion of the pair to show why both masses appear in the denominator of the acceleration equation."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video · Animation"
asset: "atwood-ramp-system.webp"
alt: "A blue block on a 20° ramp connects over a pulley to a red hanging block. Four equations give the acceleration of the system."
sample_url: "/projects/atwood-ramp-system/#video"
sample_label: "Watch the video"
video_label: "Atwood’s Machine on a Ramp — Finding the acceleration of two connected blocks as one system"
video_src: "/assets/portfolio/atwood-ramp-system.mp4"
video_poster: "/assets/portfolio/atwood-ramp-system-poster.jpg"
video_caption: "4 sec · On-screen text only"
drive_id: "1c9qoWV9hM7SxR8YoejyJT2cFLA5eQII0"
permalink: /projects/atwood-ramp-system/
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will treat two connected blocks as one system to predict which way they move from rest and calculate their shared acceleration.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">The pull along a ramp</h2>
<p>Take up the ramp as positive for A and down as positive for B. The taut, light string passes over an ideal pulley. The ramp angle is θ. The diagram shows the equal-mass case. Keep the masses distinct until the last step.</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Resolve the weights</h3><div class="line"><span class="no">1</span><div>Find the weight of block A.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>A</mi></msub><mo>=</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi></mrow></math></div></div><div class="line"><span class="no">2</span><div>Project it along the ramp with its sign.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>x</mi></msub><mo>=</mo><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi><mtext> sin </mtext><mi>θ</mi></mrow></math></div></div><div class="line"><span class="no">3</span><div>Find the pull of hanging block B.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>B</mi></msub><mo>=</mo><msub><mi>m</mi><mi>B</mi></msub><mi>g</mi></mrow></math></div></div><div class="line"><span class="no">4</span><div>Cancel tension along the two paths.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>−</mo><mi>T</mi><mo>=</mo><mn>0</mn></mrow></math></div></div></section>
<section><h3>Combine the blocks</h3><div class="line"><span class="no">5</span><div>Add the driving and opposing pulls.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><msub><mi>m</mi><mi>B</mi></msub><mi>g</mi><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi><mtext> sin </mtext><mi>θ</mi></mrow></math></div></div><div class="line"><span class="no">6</span><div>Factor out g.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mi>B</mi></msub><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mtext> sin </mtext><mi>θ</mi><mo>)</mo><mi>g</mi></mrow></math></div></div><div class="line"><span class="no">7</span><div>Add both masses.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>M</mi><mo>=</mo><msub><mi>m</mi><mi>A</mi></msub><mo>+</mo><msub><mi>m</mi><mi>B</mi></msub></mrow></math></div></div><div class="line"><span class="no">8</span><div>Apply Newton’s law along the string.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mi>A</mi></msub><mo>+</mo><msub><mi>m</mi><mi>B</mi></msub><mo>)</mo><mi>a</mi></mrow></math></div></div></section>
<section><h3>Predict the motion</h3><div class="line"><span class="no">9</span><div>Divide by the total mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mi>B</mi></msub><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mtext> sin </mtext><mi>θ</mi><mo>)</mo><mi>g</mi></mrow><mrow><msub><mi>m</mi><mi>A</mi></msub><mo>+</mo><msub><mi>m</mi><mi>B</mi></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">10</span><div>Set both masses equal.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mtext>sin </mtext><mi>θ</mi><mo>)</mo><mi>g</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">11</span><div>For a 20° incline, B accelerates down.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>≈</mo><mn>0.329</mn><mi>g</mi></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; At zero degrees, none of A’s weight acts along its path. The equation becomes the result for a level table.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/atwood-ramp-system.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../atwood-ramp-two-blocks/">Compare the solution for each block</a></p>

<section class="case-rationale" aria-labelledby="design-rationale" markdown="1">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### How much of the blue block’s weight pulls it down the ramp?

I start with the red block hanging straight down and the blue block resting on a slope. The red block’s entire weight acts along its path. Only part of the blue block’s weight pulls it back down the ramp.

That’s where the **sine of 20°** comes in. On a frictionless ramp, we multiply the blue block’s weight by that number. If the red block weighs more than the result, it drops when we release the pair.

### Why do we add the masses?

I animate the blocks together so students can check what the string lets each one do. For every centimeter it moves down, the blue block moves a centimeter up the ramp. The two blocks have the same acceleration in magnitude.

I write the difference between the two opposing pulls above the fraction bar. Below it, I put the **combined mass**. The net pull has to accelerate both blocks.

</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A taut string connects the blocks over an ideal pulley. The blue block rests on a frictionless 30° ramp. When you release the blocks, which way does the red block move? Find the acceleration of the pair. Use g = 10 m/s².</p>
  <table aria-label="Mass of each block in the ramp system">
    <tbody>
      <tr><th scope="row">Block</th><td>Red, hanging</td><td>Blue, on ramp</td></tr>
      <tr><th scope="row">Mass</th><td>3 kg</td><td>4 kg</td></tr>
    </tbody>
  </table>
  <h3 class="kicker">What I’d look for</h3>
  <p>The red block weighs 30 N. The blue block weighs 40 N, but only 40 sin 30° = 20 N pulls it down the ramp. The <strong>red block drops</strong>. The 10 N net pull accelerates 7 kg, so both blocks accelerate at about <strong>1.43&nbsp;m/s²</strong>.</p>
  <p>I made the blue block heavier. That gives students a reason to explain why comparing the two masses alone can lead to the wrong prediction.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
