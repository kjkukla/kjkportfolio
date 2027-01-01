---
layout: "project-story"
order: 24
card_title: "An Elastic Collision Between Equal Masses"
card_description: "Why does the first block stop when it hits an identical block at rest? I keep the initial conditions from the sticking collision and change what happens at contact."
title: "An Elastic Collision Between Equal Masses"
description: "Why does the first block stop when it hits an identical block at rest? I keep the initial conditions from the sticking collision and change what happens at contact."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video · Animation"
asset: "elastic-equal-masses.jpg"
alt: "Two identical blocks exchange velocities. The first stops and the second leaves to the right at the incoming speed."
sample_url: "/projects/elastic-equal-masses/#video"
sample_label: "Watch the animation"
video_label: "An Elastic Collision Between Equal Masses — Why does the first block stop when it hits an identical block at rest?"
video_src: "/assets/portfolio/elastic-equal-masses.mp4"
video_poster: "/assets/portfolio/elastic-equal-masses-poster.jpg"
video_caption: "5 sec · Silent animation"
drive_id: "1qFiX5k5ZNiHPWnTK3mbGR5dR0K5i8Hyh"
permalink: "/projects/elastic-equal-masses/"
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will explain why a moving block stops after an elastic head-on collision with an identical stationary block.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">When blocks trade velocities</h2>
<p>Both blocks have mass m. The first moves right at speed v. The second is at rest. Call their final velocities u and w, respectively. Take right as positive and neglect external impulse. Elasticity adds a second constraint to momentum conservation.</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Use momentum</h3><div class="line"><span class="no">1</span><div>Find the initial momentum.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>p</mi><mi>i</mi></msub><mo>=</mo><mi>m</mi><mi>v</mi><mo>+</mo><mi>m</mi><mo>(</mo><mn>0</mn><mo>)</mo></mrow></math></div></div><div class="line"><span class="no">2</span><div>Write the final momentum.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>p</mi><mi>f</mi></msub><mo>=</mo><mi>m</mi><mi>u</mi><mo>+</mo><mi>m</mi><mi>w</mi></mrow></math></div></div><div class="line"><span class="no">3</span><div>Equate both totals.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>m</mi><mi>v</mi><mo>=</mo><mi>m</mi><mi>u</mi><mo>+</mo><mi>m</mi><mi>w</mi></mrow></math></div></div><div class="line"><span class="no">4</span><div>Divide by the common mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>u</mi><mo>+</mo><mi>w</mi><mo>=</mo><mi>v</mi></mrow></math></div></div></section>
<section><h3>Use elasticity</h3><div class="line"><span class="no">5</span><div>Find the speed of approach.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>v</mi><mo>−</mo><mn>0</mn><mo>=</mo><mi>v</mi></mrow></math></div></div><div class="line"><span class="no">6</span><div>Match the speed of separation to it.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>w</mi><mo>−</mo><mi>u</mi><mo>=</mo><mi>v</mi></mrow></math></div></div><div class="line"><span class="no">7</span><div>Add this to the momentum equation.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>(</mo><mi>u</mi><mo>+</mo><mi>w</mi><mo>)</mo><mo>+</mo><mo>(</mo><mi>w</mi><mo>−</mo><mi>u</mi><mo>)</mo><mo>=</mo><mn>2</mn><mi>v</mi></mrow></math></div></div><div class="line"><span class="no">8</span><div>Cancel the opposite terms.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>w</mi><mo>=</mo><mn>2</mn><mi>v</mi></mrow></math></div></div></section>
<section><h3>Identify the moving block</h3><div class="line"><span class="no">9</span><div>Divide by two to find the second velocity.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>w</mi><mo>=</mo><mi>v</mi></mrow></math></div></div><div class="line"><span class="no">10</span><div>Substitute back for the first velocity.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>u</mi><mo>=</mo><mi>v</mi><mo>−</mo><mi>w</mi><mo>=</mo><mn>0</mn></mrow></math></div></div><div class="line"><span class="no">11</span><div>Check that the kinetic energy is unchanged.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>K</mi><mi>f</mi></msub><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup><mo>=</mo><msub><mi>K</mi><mi>i</mi></msub></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; In one dimension, equal masses exchange velocities in an elastic collision. If they stick instead, each moves at half the incident speed.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/elastic-equal-masses.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../inelastic-equal-masses/">Replay the collision in which the blocks stick</a></p>

<section class="case-rationale" aria-labelledby="design-rationale">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>
  <h3>Why use the same starting picture twice?</h3>
  <p>I can show the opening frame of either collision and get two reasonable predictions. The blocks could stick, or the first could stop while the second moves on. Both outcomes conserve momentum. I ask what evidence would distinguish them.</p>
  <h3>What does the replay add?</h3>
  <p>I ask students to follow just the first block through contact, then replay and follow the second. When they compare the incoming and outgoing speeds, they have a prediction to check against the kinetic energy calculation.</p>
</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A 1 kg cart moving right at 4 m/s hits an identical cart at rest. The collision is head-on and elastic. Neglect external impulse. A classmate predicts that both carts move right at 2 m/s. What does that prediction get right? What rules it out?</p>
  <h3 class="kicker">What I’d look for</h3>
  <p>Both outcomes give 4 kg·m/s to the right. Two carts at 2 m/s would have only 4 J of kinetic energy, down from 8 J. In the elastic collision, <strong>the first cart stops and the second moves right at 4 m/s</strong>.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
