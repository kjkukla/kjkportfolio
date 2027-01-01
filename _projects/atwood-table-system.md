---
layout: "project-story"
order: 8.1
card_title: "Atwood’s Machine on a Table"
card_description: "Why does a falling block accelerate more slowly when it pulls a second block across a frictionless table? I trace the motion along the string to show which mass supplies the pull and which masses accelerate."
title: "Atwood’s Machine on a Table"
description: "Why does a falling block accelerate more slowly when it pulls a second block across a frictionless table? I trace the motion along the string to show which mass supplies the pull and which masses accelerate."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video · Animation"
asset: "atwood-table-system.jpg"
alt: "A hanging block labeled m₁ accelerates down as a block labeled m₂ accelerates right across a level table."
sample_url: "/projects/atwood-table-system/#video"
sample_label: "Watch the animation"
video_label: "Atwood’s Machine on a Table — Why does a falling block accelerate more slowly when it pulls a second block across a frictionless table?"
video_src: "/assets/portfolio/atwood-table-system.mp4"
video_poster: "/assets/portfolio/atwood-table-system-poster.jpg"
video_caption: "4 sec · On-screen text only"
drive_id: "1TSi7zhIhShRT4rF1yjLvuP3YMu4JKG_I"
permalink: "/projects/atwood-table-system/"
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will derive the acceleration of a hanging block and a block on a level table by treating them as one system.</p>
</section>

{% include lesson-video.html %}

{% include derivation-controls.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/uam-3.css' | relative_url }}">
<section class="uam-body physics-steps" aria-labelledby="worked-title">
<h2 id="worked-title">One pull, two masses</h2>
<p>Assume a frictionless table, a light, taut string that does not stretch and an ideal pulley. Take down as positive for m₁ and right for m₂. The string turns the motion through 90°. Both blocks travel the same distance in the same time.</p>
<details class="uam-steps">
<summary>Work through the 11 steps</summary>
<section><h3>Identify the driving force</h3><div class="line"><span class="no">1</span><div>Find the weight of the hanging block.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>g</mi></msub><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi></mrow></math></div></div><div class="line"><span class="no">2</span><div>On the table, vertical forces balance.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>−</mo><msub><mi>m</mi><mn>2</mn></msub><mi>g</mi><mo>=</mo><mn>0</mn></mrow></math></div></div><div class="line"><span class="no">3</span><div>Block 2’s weight has no horizontal component.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>g</mi></msub><mtext>, horizontal</mtext><mo>=</mo><mn>0</mn></mrow></math></div></div><div class="line"><span class="no">4</span><div>Add the two tension terms along the string.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>−</mo><mi>T</mi><mo>+</mo><mi>T</mi><mo>=</mo><mn>0</mn></mrow></math></div></div></section>
<section><h3>Combine the masses</h3><div class="line"><span class="no">5</span><div>Add the two masses.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>M</mi><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></math></div></div><div class="line"><span class="no">6</span><div>Sum the forces along the two paths.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi><mo>−</mo><mi>T</mi><mo>+</mo><mi>T</mi></mrow></math></div></div><div class="line"><span class="no">7</span><div>Cancel the equal tensions.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi></mrow></math></div></div><div class="line"><span class="no">8</span><div>Apply Newton’s second law along the string.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mi>M</mi><mi>a</mi></mrow></math></div></div></section>
<section><h3>Find the acceleration</h3><div class="line"><span class="no">9</span><div>Divide the driving force by the total mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><mi>g</mi></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">10</span><div>Set both masses equal to m.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi></mrow><mrow><mn>2</mn><mi>m</mi></mrow></mfrac></mrow></math></div></div><div class="line"><span class="no">11</span><div>Cancel the common mass.<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>g</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math></div></div></section>
<p><strong>Quick check</strong> &nbsp; If the two masses are equal, the acceleration is g/2. One weight pulls, but both masses have to speed up.</p>
</details>
<p><a class="text-link" href="{{ '/assets/docs/atwood-table-system.pdf' | relative_url }}">Open the one-page derivation (PDF)</a></p>
</section>

<p><a class="text-link" href="../atwood-table-two-blocks/">Find the tension in the same table setup</a></p>

<section class="case-rationale" aria-labelledby="design-rationale">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>
  <h3>Where does the extra mass enter?</h3>
  <p>Cover the block on the table and the hanging block looks like a free-fall problem. I bring the second block back into view and ask what the string has to do to keep both moving together. Even on a perfectly smooth table, it takes a force to accelerate that block.</p>
  <h3>Why follow the string?</h3>
  <p>The two acceleration arrows point in different directions. I ask students to trace one path toward the pulley and then down. Along those two axes the tension terms have opposite signs. Adding the equations leaves one driving weight and two masses.</p>
</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A 2 kg block hangs from a string attached to a 3 kg block on a frictionless table. Find the acceleration. Then replace the 3 kg block with a 6 kg block. Use an ideal pulley and g = 10 m/s².</p>
  <h3 class="kicker">What I’d look for</h3>
  <p>The hanging weight stays at 20 N. The total mass rises from 5 kg to 8 kg, so the acceleration falls from <strong>4 m/s² to 2.5 m/s²</strong>. I’d ask which part of the calculation would change if the hanging mass doubled instead.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
