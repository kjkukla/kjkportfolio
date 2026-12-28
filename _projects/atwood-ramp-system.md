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
medium: "Camtasia video"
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
