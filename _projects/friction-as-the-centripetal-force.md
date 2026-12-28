---
layout: project-story
order: 16
card_title: "Friction as the Centripetal Force"
card_description: "How fast can a plate spin before a coin slips? My AP Physics 1 students compare two ways to graph the same data and use the slope of each line to estimate the coefficient of static friction."
title: "Friction as the Centripetal Force"
description: "In this AP Physics 1 lesson, students use the coin’s distance from the center of a spinning plate and the time for one turn to measure the grip between the two surfaces."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video"
asset: "centripetal-friction.webp"
alt: "A coin sits a distance r from the center of a rotating plate. A graph shows the period of rotation increasing linearly with the square root of that distance."
sample_url: "/projects/friction-as-the-centripetal-force/#video"
sample_label: "Watch the video"
video_label: "Friction as the Centripetal Force — AP Physics 1 lesson on a coin on a rotating plate"
video_src: "/assets/portfolio/friction-as-the-centripetal-force.mp4?v=e563ecb5"
video_poster: "/assets/portfolio/centripetal-friction-poster.jpg"
video_caption: "11 min 22 sec · On-screen text only"
drive_label: "Open original in Google Drive"
drive_id: "1rwdr5P7Fxmh_tGbImkV2tTcR2bvBesFm"
permalink: /projects/friction-as-the-centripetal-force/
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will identify when static friction reaches its maximum and estimate its coefficient from the slope of a graph of period squared against radius.</p>
</section>

{% include lesson-video.html %}

<section class="case-rationale" aria-labelledby="design-rationale" markdown="1">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### Why wait until the coin slips?

As the plate spins, static friction pulls the coin toward the center and keeps it moving in a circle. The faster the plate spins, the more inward force the coin needs. Just before the coin slips, static friction has reached its maximum. That’s the moment we need to identify.

I start with a timing example. If the plate makes 14 turns in 10 seconds, how long does one turn take? Students work out that the period is about 0.71 seconds. I start with several turns because a small timing error matters less when we spread it over 14 turns. Students can use the same method at each new radius.

### Why square the period?

A graph of period against radius gives us a curve. I keep the plate on screen as I work through the algebra in Camtasia. When we leave the period squared on one side of the equation, we can see how to get a straight line. We plot the square of the period against the radius.

I zoom in on two points on the line and mark the rise and run. Students use the slope to calculate a coefficient of static friction of about 0.25.

Then I use Vernier Graphical Analysis to plot the period against the square root of the radius. This method gives us a similar estimate, 0.27. Working through both solutions shows students how one choice about what to graph can save several steps in the algebra.

</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A coin sits on a level rotating plate. At each radius, you record the period just before the coin slips. Use the slope of the graph of T² against radius to estimate the coefficient of static friction. Why would a reading at a slower speed give a different result? Use g = 9.8 m/s².</p>
  <table aria-label="Radius and squared period just before the coin slips">
    <tbody>
      <tr><th scope="row">Radius (m)</th><td>0.05</td><td>0.10</td><td>0.15</td></tr>
      <tr><th scope="row">T² (s²)</th><td>0.80</td><td>1.60</td><td>2.40</td></tr>
    </tbody>
  </table>
  <h3 class="kicker">What I’d look for</h3>
  <p>The rise is 1.60 s² and the run is 0.10 m, giving a slope of <strong>16 s²/m</strong>. Just before the coin slips, the slope equals 4π²/(μₛg). Solving for μₛ gives 4π²/(16 × 9.8), or about <strong>0.25</strong>.</p>
  <p>I’d ask students to picture the plate spinning more slowly. The coin still moves in a circle, but it needs less friction. Treating that smaller force as the maximum would underestimate the grip.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
