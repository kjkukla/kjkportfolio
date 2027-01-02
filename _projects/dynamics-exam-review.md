---
layout: project-story
order: 10
card_title: "Dynamics Exam Walkthrough"
card_description: "Which force diagram shows a block speeding up to the right? I ask my AP Physics 1 students to compare three drawings and explain why two of them can’t be right."
title: "Dynamics Exam Walkthrough"
description: "I start with the five questions from the short review, then work through free-response problems and a second set of multiple-choice questions."
category: "Instructional design"
course: "AP Physics 1"
case_study_first: true
medium: "Camtasia video"
asset: "dynamics-exam-review.webp"
alt: "Two students stand on a skateboard. A separate diagram shows the forces on a block on a 30-degree incline."
sample_url: "/projects/dynamics-exam-review/#video"
sample_label: "Watch the video"
video_label: "Dynamics Exam Walkthrough — AP Physics 1 multiple-choice and free-response questions"
video_src: "/assets/portfolio/dynamics-exam-review.mp4?v=afb7cb6e"
video_poster: "/assets/portfolio/dynamics-exam-review-poster.jpg"
video_caption: "18 min 19 sec · On-screen text only"
drive_label: "Open in Google Drive"
drive_id: "1_Nzpa7lvFoMhEmk3RLjS-auRF0BbJmpV"
permalink: /projects/dynamics-exam-review/
---

<section class="case-objective" id="case-study" aria-labelledby="objective" tabindex="-1">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Students will resolve a force into components and use the block’s acceleration to check the sizes and directions of the forces in a free-body diagram.</p>
</section>

{% include lesson-video.html %}


{% include narrated-clip.html %}

<section class="case-rationale" aria-labelledby="design-rationale" markdown="1">
  <h2 class="kicker" id="design-rationale">Design Rationale</h2>

### Which part of gravity pulls the block downhill?

My students often mixed up *mg* sin θ and *mg* cos θ. In class, it helped to rotate the axes while keeping the weight arrow pointing straight down. I align one axis with the ramp and the other perpendicular to it. Then I ask, “What happens if we lower the ramp until it’s flat?”

The two 30° angles are the key. Weight points straight down, perpendicular to the horizontal. The inward axis is perpendicular to the ramp. Turning both lines through 90° preserves the angle between them.

At zero degrees, gravity has no component along the surface. That gives students a way to check their choice. The downhill component is **mg sin θ**. The component into the ramp is **mg cos θ**. I take downhill as positive *x* and outward as positive *y*. That makes the signed components *W*<sub>x</sub> = *mg* sin θ and *W*<sub>y</sub> = −*mg* cos θ.

On the 30° ramp, gravity alone would give the 1 kg block an acceleration of about 5 m/s² downhill. We measure 4 m/s² downhill. The difference tells us that friction acts uphill with a force of about 1 N. The block still speeds up as it slides down.

[Watch the ramp example at 16:17](?start=ramp#video)

### Which diagram matches the motion?

A rope pulls a block up and to the right as the block speeds up along the floor. I show three students’ free-body diagrams side by side so the class can check each drawing against the same motion. Each includes the same four forces. The difference is in the lengths and directions of the arrows.

I draw the horizontal and vertical components of the pull in red. In diagrams 2 and 3, friction cancels the horizontal pull. Only **Student 1’s diagram** leaves a net force to the right while the vertical forces balance.

### Does lifting the rope always increase acceleration?

A steeper pull has a smaller horizontal component, but it also reduces the normal force. As the block slides, less normal force means less kinetic friction. I hold the tension fixed and compare the changes side by side. From 0° to 10° in this example, friction falls more than the forward pull does. From 30° to 40°, the forward pull falls more.

[Compare the rope angles at 6:48](?start=rope#video)

### Can two students get a skateboard moving by pushing each other?

In the last question, two students stand on the same stationary skateboard. One suggests that the other give a push. I draw a circle around both students and the board so we can decide which forces act from outside that circle.

The push can change how each student moves. But the two forces they exert on each other cancel when we consider the whole system. To accelerate its center of mass horizontally, we need a net horizontal force from outside the circle.

</section>

<section class="case-ticket" aria-labelledby="exit-ticket">
  <h2 class="kicker" id="exit-ticket">Proposed exit ticket</h2>
  <p>A crate weighing 20 N slides to the right along a level floor. A student draws the normal force equal to the weight and friction equal to the horizontal pull. Use the measurements below to correct the diagram. What happens to the crate’s speed?</p>
  <table aria-label="Components of the rope’s pull and the force of friction on the crate">
    <tbody>
      <tr><th scope="row">Force</th><td>Rope, right</td><td>Rope, up</td><td>Friction, left</td></tr>
      <tr><th scope="row">Size</th><td>12 N</td><td>5 N</td><td>8 N</td></tr>
    </tbody>
  </table>
  <h3 class="kicker">What I’d look for</h3>
  <p>The rope supplies 5 N of upward force, so the floor supplies the remaining <strong>15 N</strong>. The horizontal forces leave <strong>4 N to the right</strong>. The crate is already moving right, so it speeds up.</p>
  <p>I’d look at the arrow lengths before checking the arithmetic. The rope’s upward component and the normal force should add up to the weight. Its rightward component should be longer than the friction arrow.</p>
</section>

<a class="text-link case-review" href="#case-study">Back to the case study <span aria-hidden="true">↑</span></a>
