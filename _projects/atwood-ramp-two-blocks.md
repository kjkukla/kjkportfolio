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
medium: "Camtasia video"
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
