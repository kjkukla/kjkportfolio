---
layout: "project-story"
order: 26
card_title: "Deriving the Final Velocities in an Elastic Collision"
card_description: "How can we predict both final velocities when two objects collide head-on and bounce apart? I start with the forces the objects exert on each other and build the two conservation equations students need to solve the problem."
title: "Deriving the Final Velocities in an Elastic Collision"
description: "How can we predict both final velocities when two objects collide head-on and bounce apart? I start with the forces the objects exert on each other and build the two conservation equations students need to solve the problem."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video"
asset: "elastic-collision-derivation.jpg"
alt: "Masses m₁ and m₂ approach each other with signed velocities u₁ and u₂. The two final velocities v₁ and v₂ are unknown."
sample_url: "/projects/elastic-collision-derivation/#video"
sample_label: "Watch the video"
video_label: "Deriving the Final Velocities in an Elastic Collision — How can we predict both final velocities when two objects collide head-on and bounce apart?"
video_src: "/assets/portfolio/elastic-collision-derivation.mp4"
video_poster: "/assets/portfolio/elastic-collision-derivation-poster.jpg"
video_caption: "10 min 52 sec · On-screen text only"
drive_id: "1SnPfRWh0xsAb7_ZPlvosWtE9F-khZuhW"
permalink: "/projects/elastic-collision-derivation/"
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will derive both final velocities for an elastic collision in one dimension using conservation of momentum and kinetic energy.</p>
</section>

{% include lesson-video.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">Deriving collision velocities</h2>
<p>The video marks initial velocities with a subscript 0. Here u₁ and u₂ are the initial velocities and v₁ and v₂ are the final velocities. Use one positive direction for both masses. Assume negligible external impulse and a nonzero exchange of momentum. For step 4, use b² − c² = (b − c)(b + c).</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Relate the two conservation laws</h3><div class="line"><span class="no">1</span><div>Conserve momentum.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>u</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>u</mi><mn>2</mn></msub><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow></math></div></div><div class="line"><span class="no">2</span><div>Group by mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>(</mo><msub><mi>u</mi><mn>1</mn></msub><mo>−</mo><msub><mi>v</mi><mn>1</mn></msub><mo>)</mo><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mo>(</mo><msub><mi>v</mi><mn>2</mn></msub><mo>−</mo><msub><mi>u</mi><mn>2</mn></msub><mo>)</mo></mrow></math></div></div><div class="line"><span class="no">3</span><div>Conserve kinetic energy and multiply by two.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>1</mn></msub><msubsup><mi>u</mi><mn>1</mn><mn>2</mn></msubsup><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msubsup><mi>u</mi><mn>2</mn><mn>2</mn></msubsup><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><msubsup><mi>v</mi><mn>1</mn><mn>2</mn></msubsup><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msubsup><mi>v</mi><mn>2</mn><mn>2</mn></msubsup></mrow></math></div></div><div class="line"><span class="no">4</span><div>Group the squared terms by mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>(</mo><msubsup><mi>u</mi><mn>1</mn><mn>2</mn></msubsup><mo>−</mo><msubsup><mi>v</mi><mn>1</mn><mn>2</mn></msubsup><mo>)</mo><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mo>(</mo><msubsup><mi>v</mi><mn>2</mn><mn>2</mn></msubsup><mo>−</mo><msubsup><mi>u</mi><mn>2</mn><mn>2</mn></msubsup><mo>)</mo></mrow></math></div></div><div class="line"><span class="no">5</span><div>Factor both sides and divide by step 2.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>u</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>1</mn></msub><mo>=</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><msub><mi>u</mi><mn>2</mn></msub></mrow></math></div></div></section>
<section><h3>Eliminate one unknown</h3><div class="line"><span class="no">6</span><div>Separate the final and initial velocities.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mn>2</mn></msub><mo>−</mo><msub><mi>v</mi><mn>1</mn></msub><mo>=</mo><msub><mi>u</mi><mn>1</mn></msub><mo>−</mo><msub><mi>u</mi><mn>2</mn></msub></mrow></math></div></div><div class="line"><span class="no">7</span><div>Solve for the second final velocity.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mn>2</mn></msub><mo>=</mo><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>u</mi><mn>1</mn></msub><mo>−</mo><msub><mi>u</mi><mn>2</mn></msub></mrow></math></div></div><div class="line"><span class="no">8</span><div>Substitute into the final momentum.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>p</mi><mi>f</mi></msub><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>u</mi><mn>1</mn></msub><mo>−</mo><msub><mi>u</mi><mn>2</mn></msub><mo>)</mo></mrow></math></div></div><div class="line"><span class="no">9</span><div>Equate to initial momentum and collect terms.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><msub><mi>v</mi><mn>1</mn></msub><mo>=</mo><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><msub><mi>u</mi><mn>1</mn></msub><mo>+</mo><mn>2</mn><msub><mi>m</mi><mn>2</mn></msub><msub><mi>u</mi><mn>2</mn></msub></mrow></math></div></div></section>
<section><h3>Find both final velocities</h3><div class="line"><span class="no">10</span><div>Divide by the total mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo><msub><mi>u</mi><mn>1</mn></msub><mo>+</mo><mn>2</mn><msub><mi>m</mi><mn>2</mn></msub><msub><mi>u</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">11</span><div>Substitute into step 7 and combine terms.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><mn>2</mn><msub><mi>m</mi><mn>1</mn></msub><msub><mi>u</mi><mn>1</mn></msub><mo>+</mo><mo>(</mo><msub><mi>m</mi><mn>2</mn></msub><mo>−</mo><msub><mi>m</mi><mn>1</mn></msub><mo>)</mo><msub><mi>u</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; Set the masses equal. The first formula gives v₁ = u₂ and the second gives v₂ = u₁. The two objects exchange velocities.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/elastic-collision-derivation.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../elastic-unequal-masses/">Apply the equations to a collision between unequal masses</a></p>

<section class="case-rationale" aria-labelledby="design-rationale">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>
  <h3>Why start with the contact forces?</h3>
  <p>I pause while the two objects are touching. Each experiences a force of the same magnitude for the same time, in opposite directions. The two impulses cancel in the total. That gives students a physical reason to write the momentum equation before they see a line of algebra.</p>
  <h3>Where does the second equation become useful?</h3>
  <p>The kinetic energy equation has squared velocities. I group the terms by mass in both equations so students can spot the same velocity differences after factoring. Dividing by the nonzero momentum exchange leaves a simple result. The objects separate as fast as they approached. Students can return to that step from the chapter list.</p>
</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>Two identical carts approach each other at +4 m/s and −2 m/s. They collide elastically along one straight track. Neglect external impulse. Predict both final velocities, then check the separation speed and total momentum.</p>
  <h3 class="kicker">What I’d look for</h3>
  <p>The carts exchange velocities. The first leaves at <strong>−2 m/s</strong> and the second at <strong>+4 m/s</strong>. They separate at 6 m/s, the original approach speed. For a cart mass of 1 kg each, the total momentum is +2 kg·m/s before and after.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
