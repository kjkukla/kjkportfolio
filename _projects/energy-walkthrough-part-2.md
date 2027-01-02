---
layout: project-story
order: 21
card_title: "Energy Walkthrough, Part 2 of 2"
card_description: "Why does a falling ball’s kinetic energy curve upward on a graph of energy versus time? In this shorter review, my AP Physics 1 students connect the shape of the graph to the equation."
title: "Energy Walkthrough, Part 2 of 2"
description: "Energy graphs were among the concepts my AP Physics 1 students struggled with most. I show the falling ball, the energy bars, and the curves side by side so students can follow one instant across all three views."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video"
asset: "energy-walkthrough-part-2.webp"
alt: "A green kinetic energy curve rises as a blue potential energy curve falls. An orange line marks their constant total, and matching colors identify the terms in the equation."
sample_url: "/projects/energy-walkthrough-part-2/#video"
sample_label: "Watch the video"
video_label: "Energy Walkthrough, Part 2 of 2 — Energy graphs, springs, and mechanical energy"
video_src: "/assets/portfolio/energy-walkthrough-part-2.mp4"
video_poster: "/assets/portfolio/energy-walkthrough-part-2-poster.jpg"
video_caption: "Part 2 of 2 · 15 min 2 sec · On-screen text only"
drive_id: "1i8O9UDvqGdeK5Z7gWfj4Z4Qgjdyxazin"
permalink: /projects/energy-walkthrough-part-2/
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will explain where the kinetic and potential energy curves cross and why their sum stays constant. They’ll then compare the effects of doubling a spring’s stiffness and doubling its stretch.</p>
</section>

<p class="energy-shortcuts"><a class="text-link" href="{{ page.video_src | relative_url | escape }}#t=15,124">Watch the graph explanation (1:49)</a> <a class="text-link" href="#graph-practice">Try the graph question</a></p>

{% include lesson-video.html %}

<link rel="stylesheet" href="{{ '/assets/portfolio/energy-practice.css' | relative_url }}">
<section class="case-ticket energy-practice" id="graph-practice" tabindex="-1" aria-labelledby="graph-prompt">
  <p class="kicker">AP Physics 1 · Reading a graph</p>
  <h2 id="graph-prompt">What happens where the curves cross?</h2>
  <p>A 1 kg ball falls from rest through 5 m. Take the ground as zero height, use <i>g</i> = 10 m/s², and ignore air resistance.</p>
  <p>How much energy does each curve represent where the green and blue lines cross? Move through the fall to see what changes and what stays constant.</p>
  {% include falling-ball-graph.html %}
  <details>
    <summary>Check your reading of the graph</summary>
    <p>At the crossing, the two energies are equal. Together they add up to 50 J, so each is <strong>25 J</strong>. A moment later, kinetic energy exceeds 25 J and gravitational potential energy falls below 25 J. Their sum stays at 50 J throughout the fall.</p>
  </details>
  <details>
    <summary>Why does the green curve get steeper?</summary>
    <p>The ball starts from rest and gains equal amounts of speed in equal time intervals. Kinetic energy depends on the square of speed. Double the time since release and the speed doubles, so the kinetic energy grows by a factor of four.</p>
  </details>
</section>


{% include narrated-clip.html %}

<p><a class="text-link" href="../energy-walkthrough-part-1/">Back to Part 1 — The full walkthrough and worked examples</a></p>

<section class="case-rationale" aria-labelledby="design-rationale" markdown="1">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### Why does the green line curve upward?

Pause the fall and match the height of each bar to a point on the curve of the same color. Then think back to the system boundary in Part 1. If we study the ball alone, we would leave out the blue gravitational potential energy curve. The orange total would rise with the green curve because gravity does positive work on the falling ball.

I put a red box around the velocity in the kinetic energy equation. Then I use an arrow to show where to substitute the expression for velocity. For a ball dropped from rest, the speed doubles when the time in free fall doubles. Because we square the speed, the kinetic energy **quadruples**. That’s why the green curve gets steeper as the ball falls.

### What happens if we stretch a spring twice as far?

I highlight two parts of the spring energy equation in turn. First, we compare two springs stretched the same distance. The spring with twice the stiffness stores twice as much energy.

Then we keep the same spring and double the stretch. This time the energy quadruples. I highlight the exponent on the displacement term so students can see what this example has in common with the falling ball.

</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>Start with a spring that stores 0.50 J. In one trial you double its stiffness and keep the stretch the same. In another you go back to the original spring and double the stretch. How much energy does the spring store in each trial? Explain the difference.</p>
  <table aria-label="Spring stiffness and stretch for the starting setup and each new trial">
    <tbody>
      <tr><th scope="row">Stiffness (N/m)</th><td>100</td><td>200</td><td>100</td></tr>
      <tr><th scope="row">Stretch (m)</th><td>0.10</td><td>0.10</td><td>0.20</td></tr>
    </tbody>
  </table>
  <h3 class="kicker">What I’d look for</h3>
  <p>In the spring energy equation, ½kx², doubling k doubles the energy to <strong>1.0 J</strong>. Doubling x multiplies the energy by 2², so the original spring now stores <strong>2.0 J</strong>.</p>
  <p>I’d ask students to connect the last trial to the falling ball in the video. Which quantity in the kinetic energy equation plays the same role as stretch? A student who points to speed can show why doubling it also quadruples the energy.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
