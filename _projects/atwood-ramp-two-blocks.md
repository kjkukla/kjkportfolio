---
layout: project-story
order: 8
card_title: "Atwood’s Machine, Block by Block"
card_description: "Where did the tension go? I match each equation to the color of its block so students can follow the same ramp problem one block at a time."
title: "Atwood’s Machine, Block by Block"
description: "I solve the ramp problem a second way. Writing a separate equation for each block lets students follow the tension in the string until it drops out of the calculation."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video · Animation"
asset: "atwood-ramp-two-blocks.webp"
alt: "Red equations describe the hanging block, and blue equations describe the block on the incline. The hanging block has reached the floor."
sample_url: "/projects/atwood-ramp-two-blocks/#video"
sample_label: "Watch the video"
video_label: "Atwood’s Machine, Block by Block — Solving the ramp problem with a separate force equation for each mass"
video_src: "/assets/portfolio/atwood-ramp-two-blocks.mp4"
video_poster: "/assets/portfolio/atwood-ramp-two-blocks-poster.jpg"
video_caption: "10 sec · On-screen text only"
drive_id: "13VCI6QymOEs0FBPfk5iKuD9nbYJdVb9S"
permalink: /projects/atwood-ramp-two-blocks/
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will write a force equation for each block, explain the sign of the tension in each equation, and use the pair of equations to find the tension.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">Tension on a ramp</h2>
<p>Take up the frictionless ramp as positive for A and down as positive for B. The string is light, taut and inextensible. The pulley is ideal. The tension pulls in the positive direction on A and in the negative direction on B. The ramp angle is θ.</p>
<details class="uam-steps">
<summary>Work through the 10 steps</summary>
<section><h3>Write two equations</h3><div class="line"><span class="no">1</span><div>Resolve A’s weight along the ramp.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>x</mi></msub><mo>=</mo><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi><mtext> sin </mtext><mi>θ</mi></mrow></math></div></div><div class="line"><span class="no">2</span><div>Apply Newton’s law to A.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi><mtext> sin </mtext><mi>θ</mi><mo>=</mo><msub><mi>m</mi><mi>A</mi></msub><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">3</span><div>Apply Newton’s law to B.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mi>B</mi></msub><mi>g</mi><mo>−</mo><mi>T</mi><mo>=</mo><msub><mi>m</mi><mi>B</mi></msub><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">4</span><div>Solve the hanging equation for T.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mi>B</mi></msub><mo>(</mo><mi>g</mi><mo>−</mo><mi>a</mi><mo>)</mo></mrow></math></div></div></section>
<section><h3>Remove tension</h3><div class="line"><span class="no">5</span><div>Substitute this expression into A’s equation.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mi>B</mi></msub><mo>(</mo><mi>g</mi><mo>−</mo><mi>a</mi><mo>)</mo><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi><mtext> sin </mtext><mi>θ</mi><mo>=</mo><msub><mi>m</mi><mi>A</mi></msub><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">6</span><div>Group terms containing acceleration.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mi>B</mi></msub><mi>g</mi><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mi>g</mi><mtext> sin </mtext><mi>θ</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mi>A</mi></msub><mo>+</mo><msub><mi>m</mi><mi>B</mi></msub><mo>)</mo><mi>a</mi></mrow></math></div></div><div class="line"><span class="no">7</span><div>Divide by the sum of the masses.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mi>B</mi></msub><mo>−</mo><msub><mi>m</mi><mi>A</mi></msub><mtext> sin </mtext><mi>θ</mi><mo>)</mo><mi>g</mi></mrow><mrow><msub><mi>m</mi><mi>A</mi></msub><mo>+</mo><msub><mi>m</mi><mi>B</mi></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">8</span><div>Return to the hanging block.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mi>B</mi></msub><mo>(</mo><mi>g</mi><mo>−</mo><mi>a</mi><mo>)</mo></mrow></math></div></div></section>
<section><h3>Find the force in the string</h3><div class="line"><span class="no">9</span><div>Substitute for a and combine terms.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mi>A</mi></msub><msub><mi>m</mi><mi>B</mi></msub><mi>g</mi><mo>(</mo><mn>1</mn><mo>+</mo><mtext>sin </mtext><mi>θ</mi><mo>)</mo></mrow><mrow><msub><mi>m</mi><mi>A</mi></msub><mo>+</mo><msub><mi>m</mi><mi>B</mi></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">10</span><div>Use the ramp block to check.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>m</mi><mi>A</mi></msub><mo>(</mo><mi>a</mi><mo>+</mo><mi>g</mi><mtext> sin </mtext><mi>θ</mi><mo>)</mo></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; For a 30° ramp with masses of 4 kg for A and 3 kg for B and g = 10 m/s², the acceleration is 10/7 m/s². Either equation gives a tension of about 25.7 N.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/atwood-ramp-two-blocks.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../atwood-ramp-system/">See the same problem solved as one system</a></p>

<section class="case-rationale" aria-labelledby="design-rationale" markdown="1">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### Why does tension have opposite signs?

I match each equation to the color of its block so students can check the sign of each force against the direction the block moves. Red marks the hanging block and blue marks the block on the ramp. For each block, I take its direction of motion as positive. That means down for red and up the ramp for blue.

Follow the **T** in the two sets of equations. The string pulls up on the red block, against its motion. It pulls the blue block up the ramp, in the direction of its motion.

### Where does the tension go?

I solve the red equation for tension. The same string runs over an ideal pulley, so the tension is the same on both sides. I can substitute my result for the T in the blue equation. The first line in black shows the substitution.

Pause on the last line and compare it with the result for the whole system. The two methods give the same acceleration. If we also want the tension while the blocks are moving, we can put that acceleration back into the red equation.

</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>The red block accelerates down as the blue block accelerates up a frictionless 30° ramp. The string and pulley are ideal. Take each block’s direction of motion as positive. Write both equations and find the tension. Use g = 10 m/s².</p>
  <table aria-label="Mass of each block in the two force diagrams">
    <tbody>
      <tr><th scope="row">Block</th><td>Red, hanging</td><td>Blue, on ramp</td></tr>
      <tr><th scope="row">Mass</th><td>3 kg</td><td>4 kg</td></tr>
    </tbody>
  </table>
  <h3 class="kicker">What I’d look for</h3>
  <p>For red, <strong>30 − T = 3a</strong>. For blue, <strong>T − 20 = 4a</strong>. Adding gives 10 = 7a. Substituting a = 10/7 m/s² into either equation gives a tension of about <strong>25.7&nbsp;N</strong>.</p>
  <p>I used the same blocks as in the other ramp problem so students can check their acceleration. I’d also ask them to point to each tension arrow. The string pulls against the red block’s motion and along the blue block’s motion.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
