---
layout: project-story
order: 3.75
wide: true
card_title: "Deriving UAM 3"
card_description: "How can we determine final velocity without knowing elapsed time? Students use a velocity–time graph to derive the third kinematic equation for uniformly accelerated motion."
title: "Deriving UAM 3"
tab_title: "UAM 3"
description: "How can we determine final velocity without knowing elapsed time? I use the slope and area of a velocity–time graph to derive the third kinematic equation for uniformly accelerated motion and show where the factor of 2 comes from."
category: "AP Physics 1"
medium: "Kinematics · Kukla"
card_medium: "AP Physics 1 · Kinematics · Kukla"
asset: "uam-3.jpg"
alt: "Kukla’s UAM 3 handout pairs the velocity equation with the two areas under a velocity–time graph."
sample_url: "/assets/docs/UAM-3-Kukla.pdf"
sample_label: "Open the handout (PDF)"
permalink: /projects/uam-3/
---
<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="case-objective" aria-labelledby="uam-goal">
<h2 class="kicker" id="uam-goal">Learning objective</h2>
<p>I can use the area and slope of a velocity–time graph to derive <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>=</mo><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi></mrow></math> and explain how the direction of motion determines the sign of the final velocity.</p>
</section>
<figure class="uam-graph">
<img width="384" height="216" src="{{ '/assets/portfolio/velocity-time.svg' | relative_url }}" alt="A line rises from initial velocity v zero to final velocity v. Rectangle A extends up to v zero. The remaining triangle B has height v minus v zero. Both span time t.">
<figcaption>Imagine the cart kept its initial velocity. <strong>Which area would disappear?</strong></figcaption>
</figure>

{% include narrated-clip.html %}

<section class="uam-body" aria-labelledby="uam-read">
<h2 id="uam-read">Read the graph</h2>
<p>Take right as positive. The cart moves to the right with constant acceleration. The signed area under the line gives its displacement.</p>
<p><b class="area-a">A</b> The rectangle gives the displacement at the initial velocity, <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi></mrow></math>.</p>
<p><b class="area-b">B</b> The triangle gives the extra displacement from speeding up, <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>t</mi><mo>(</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mo>)</mo></mrow></math>. If the velocity stayed constant, this triangle would disappear.</p>
<details class="uam-steps">
<summary>Work through the 15 steps</summary>
<section><h3>Find displacement</h3>
<div class="line"><span class="no">1</span><div><p>Add the two signed areas.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>t</mi><mo>(</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mo>)</mo></mrow></math></div></div>
<div class="line"><span class="no">2</span><div><p>Distribute ½<i>t</i> over the difference.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>v</mi><mi>t</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi></mrow></math></div></div>
<div class="line"><span class="no">3</span><div><p>Group the two initial-velocity terms.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>)</mo><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>v</mi><mi>t</mi></mrow></math></div></div>
<div class="line"><span class="no">4</span><div><p>Combine like terms.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>v</mi><mi>t</mi></mrow></math></div></div>
<div class="line"><span class="no">5</span><div><p>Factor out ½<i>t</i>.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>t</mi><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mo>)</mo></mrow></math></div></div>
<div class="line"><span class="no">6</span><div><p>Multiply average velocity by elapsed time.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mi>t</mi></mrow></math></div></div>
</section>
<section><h3>Eliminate time</h3>
<div class="line"><span class="no">7</span><div><p>Use the slope of the velocity–time graph.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow><mrow><mi>t</mi></mrow></mfrac></mrow></math></div></div>
<div class="line"><span class="no">8</span><div><p>Multiply both sides by the elapsed time.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mi>t</mi><mo>=</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow></math></div></div>
<div class="line"><span class="no">9</span><div><p>Multiply equation 6 by 2<i>a</i> and cancel the 2.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mo>)</mo><mi>a</mi><mi>t</mi></mrow></math></div></div>
<div class="line"><span class="no">10</span><div><p>Replace <i>at</i> with <i>v</i> − <i>v</i>₀ from equation 8.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><mo>(</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>v</mi><mo>)</mo><mo>(</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mo>)</mo></mrow></math></div></div>
<div class="line"><span class="no">11</span><div><p>Expand the product.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>v</mi><mo>−</mo><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><msup><mi>v</mi><mn>2</mn></msup><mo>−</mo><mi>v</mi><msub><mi>v</mi><mn>0</mn></msub></mrow></math></div></div>
<div class="line"><span class="no">12</span><div><p>Cancel the two opposite cross terms.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mo>−</mo><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup></mrow></math></div></div>
</section>
<section><h3>Solve for final velocity</h3>
<div class="line"><span class="no">13</span><div><p>Add the initial velocity squared to both sides.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>=</mo><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi></mrow></math></div></div>
<div class="line"><span class="no">14</span><div><p>Replace displacement with final minus initial position.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>v</mi><mn>2</mn></msup><mo>=</mo><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><mi>a</mi><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo>)</mo></mrow></math></div></div>
<div class="line"><span class="no">15</span><div><p>Use both signs of the square root in equation 13.</p><math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>v</mi><mo>=</mo><mo>±</mo><msqrt><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><mi>a</mi><mi mathvariant="normal">Δ</mi><mi>x</mi></msqrt></mrow></math></div></div>
</section>
<p>The square root gives the speed. Choose the sign of the velocity from the final direction of motion. If the cart is at rest, its velocity is zero.</p>
</details>
<a class="text-link" download href="{{ '/assets/docs/UAM-3-Kukla.pdf' | relative_url }}">Download the Kukla handout (PDF)</a>
<h2>Check your reasoning</h2>
<p>The cart starts at +2 m/s and accelerates at a constant +2 m/s². After a displacement of +8 m, what is its velocity? Explain how you chose the sign.</p>
<details><summary>Check your answer</summary>
<p>Substitute the values in SI units. You get <i>v</i>² = 2² + 2(2)(8) = 36, so the speed is 6 m/s. The cart started to the right and accelerated to the right. Its final velocity is <strong>+6 m/s</strong>.</p>
<p>The change in velocity is 4 m/s. Divide by 2 m/s² to get 2 seconds, then check the graph. The rectangle contributes 2 × 2 = 4 m. The triangle adds ½ × 2 × (6 − 2) = 4 m. Together they give the original 8 m.</p>
</details>
</section>
<section class="case-rationale uam-body" aria-labelledby="uam-design">
<h2 id="uam-design" class="kicker">Design Rationale</h2>
<h3>Where does the 2 come from?</h3>
<p>A student can memorize the equation and still wonder why acceleration times displacement gets doubled. I use the triangle to introduce the factor of ½. In step 6, that fraction is still there in the average velocity. In step 9, multiplying both sides by 2<i>a</i> clears the denominator and puts the 2 next to the acceleration.</p>
<h3>Why keep the graph in view?</h3>
<p>The same line gives students two facts they need. Its area gives displacement and its slope gives acceleration. I put those calculations side by side on the handout so students can see where they meet. Substituting <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mi>t</mi><mo>=</mo><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow></math> eliminates time without dividing by acceleration, even when the acceleration is zero.</p>
<h3>What I look for</h3>
<p>When a student writes ±6 m/s, I ask which way the cart is moving. I listen for a reason grounded in the initial velocity and the direction of acceleration. A correct speed answers only half the question.</p>
</section>
