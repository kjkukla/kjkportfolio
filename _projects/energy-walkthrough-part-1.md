---
layout: project-story
order: 20
card_title: "Energy Walkthrough, Part 1 of 2"
card_description: "Should we include Earth in the system? I use a ball toss to show how that decision changes the way students account for energy, then connect it to an AP Physics 1 exam question."
title: "Energy Walkthrough, Part 1 of 2"
description: "I ask my AP Physics 1 students to draw a boundary around the objects they want to study. Moving that boundary changes how they explain the motion of a ball."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video"
asset: "energy-walkthrough-part-1.webp"
alt: "Energy bars show a falling ball gaining kinetic energy as gravitational potential energy decreases. A worked example gives a final speed of 10 m/s."
sample_url: "/projects/energy-walkthrough-part-1/#video"
sample_label: "Watch the video"
sample_fragment: "#t=183,266"
video_label: "Energy Walkthrough, Part 1 of 2 — Choosing a system and tracking energy"
video_src: "/assets/portfolio/energy-walkthrough-part-1-chapter-1.mp4?v=995df60b"
video_poster: "/assets/portfolio/energy-walkthrough-part-1-poster.jpg"
video_caption: "Part 1 of 2 · 46 min 27 sec total · On-screen text only"
drive_id: "1zmeF7ppoihE89fpPNmwqXbRIzdrIQRCl"
permalink: /projects/energy-walkthrough-part-1/
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will explain a ball’s change in kinetic energy with and without Earth in the system, then use a chosen zero height to calculate the ball’s speed before impact.</p>
</section>

<p class="energy-shortcuts"><a class="text-link" href="{{ page.video_src | relative_url | escape }}{{ page.sample_fragment | escape }}">Watch the ball toss (1:23)</a> <a class="text-link" href="#ap-practice">Try the AP Physics 1 practice question</a></p>

{% include lesson-video.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/energy-practice.css' | relative_url }}">
<section class="case-ticket energy-practice" id="ap-practice" tabindex="-1" aria-labelledby="ap-prompt">
  <p class="kicker">AP Physics 1 · Practice</p>
  <h2 id="ap-prompt">Where did the 12 joules go?</h2>
  <p>After a ball leaves your hand, it loses 12 J of kinetic energy on the way up. Ignore air resistance. Explain the change twice, first for the ball alone and then for the ball and Earth together.</p>
  <details>
    <summary>Check your explanation for the ball alone</summary>
    <p>Earth lies outside the system. Its gravitational force points down while the ball moves up, so gravity does <strong>−12 J of work</strong> on the ball. That accounts for the decrease in kinetic energy.</p>
  </details>
  <details>
    <summary>Check your explanation for the ball and Earth</summary>
    <p>Gravity now acts within the system. The ball loses 12 J of kinetic energy as the ball–Earth system gains <strong>12 J of gravitational potential energy</strong>. The total mechanical energy stays constant.</p>
  </details>
  <div class="exam-note">
    <h3 class="kicker">How the AP exam tested this idea</h3>
    <p>On the 2023 AP Physics 1 exam, Question 5(b)(ii) asked about a rotating rod and sphere. Students could earn one point by explaining that Earth was outside the system, so gravity was an external force doing work on the rod and sphere.</p>
    <p>The ball rises against gravity, so gravity does negative work. The rod and sphere swung downward, so gravity did positive work.</p>
    <a class="text-link" href="https://apcentral.collegeboard.org/media/pdf/ap-physics-1-course-and-exam-description.pdf#page=216">College Board’s falling-box example (PDF, p. 209)</a>
  </div>
</section>

<p><a class="text-link" href="../energy-walkthrough-part-2/">Continue to Part 2 — Why do the energy curves cross?</a></p>

<section class="case-rationale" aria-labelledby="design-rationale" markdown="1">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### What belongs inside the boundary?

I ask students to follow the dashed red line as the ball moves. First it encloses the ball alone, then the ball and the hand, then all three objects. For the last choice, it curves around the hand to include only the ball and Earth. What changes when we move Earth across the boundary?

That choice changes how we describe the fall. If we study just the ball, gravity does work on it. If we include Earth, we can track the energy of the ball and Earth together. As the ball falls, one bar on the graph gets shorter and another grows. The bar for total mechanical energy stays the same height when we ignore air resistance.

### Which terms can we cross out?

I write the full equation for mechanical energy before and after the fall. I cross out one term at a time so students can tie each cancellation to a detail in the problem. We release the ball from rest, so its initial kinetic energy is zero. There’s no spring. We choose the ground as our zero height, so the gravitational potential energy reaches zero just before impact.

The gravitational potential energy we started with now equals the ball’s kinetic energy. In one example, we drop a 2 kg ball from 5 meters. Using 10 m/s² for gravitational acceleration, we get **10 m/s** just before the ball hits the ground. The mass cancels, so students can predict what would happen if we dropped a heavier ball from the same height.

</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A 3 kg ball falls from rest. Include Earth in your system, take the ground as zero height, and ignore air resistance. Which terms can you cross out of the energy equation at each position? How fast is the ball moving as it passes the window? Use g = 10 m/s².</p>
  <table aria-label="Height of the ball at release and as it passes a window">
    <tbody>
      <tr><th scope="row">Position</th><td>Release</td><td>Window</td></tr>
      <tr><th scope="row">Height</th><td>8.0 m</td><td>3.0 m</td></tr>
    </tbody>
  </table>
  <h3 class="kicker">What I’d look for</h3>
  <p>At release, the kinetic energy is zero and the gravitational potential energy is 3 × 10 × 8 = <strong>240 J</strong>. At the window, both terms matter. The system still has 90 J of gravitational potential energy. That leaves 150 J of kinetic energy. Solving ½mv² = 150 J gives <strong>10 m/s</strong>.</p>
  <p>I chose a point partway through the fall to see which terms students cross out. If they set the final potential energy to zero, I’d ask them to point to the zero height they chose.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
