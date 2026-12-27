---
layout: project-story
order: 4
card_title: "Cart on a Turntable"
card_description: "How can students test a formula for acceleration with a probe that measures force? In this AP Physics 1 video, they design an experiment and use a graph to find the cart’s mass."
title: "Cart on a Turntable"
description: "An AP Physics 1 video lesson on designing an experiment to test the equation for centripetal acceleration."
category: "Instructional design"
medium: "Camtasia video"
asset: "centripetal-acceleration.webp"
alt: "A cart attached to a force probe on a turntable, beside a graph of force against the inverse square of the rotation period."
sample_url: "/projects/centripetal-acceleration/#video"
sample_label: "Watch the video"
permalink: /projects/centripetal-acceleration/
---

<figure id="video" class="lesson-video">
  <video controls playsinline preload="metadata" width="736" height="414"
         aria-label="Cart on a Turntable — AP Physics 1 lesson on centripetal acceleration"
         poster="{{ '/assets/portfolio/turntable-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/cart-on-a-turntable.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/cart-on-a-turntable.mp4' | relative_url }}">Open the MP4 video</a>
  </video>
  <figcaption><span>5 min 10 sec · On-screen text only</span><a href="https://drive.google.com/file/d/1w8TnlBeHyieZhZpPXpgZVW2hs5pEEeMK/view">Open in Google Drive</a></figcaption>
</figure>

<script>
  // The case study's Watch link also works as a jump to the player without JavaScript.
  document.querySelector('.case-hero a[href$="#video"]')?.addEventListener('click', () => {
    const lesson = document.querySelector('#video video');
    lesson.play().catch(() => lesson.focus());
  });
</script>

## What can we measure?

I made this video for my AP Physics 1 students at Henry M. Jackson High School. The free-response question gives students the equation for centripetal acceleration and asks them to design an experiment to test it. The probe measures the inward force on the cart. Dividing that force by the cart’s mass gives us its acceleration. But how do we find its speed?

I used Camtasia to reveal the algebra one step at a time beside a diagram of the turntable. Tracing the cart’s path makes one step easier to see. In a full turn, the cart travels the circumference of a circle. Students can calculate that distance from the radius, then divide it by the time for one turn measured on video.

## What does the slope tell us?

With the same cart at the same radius, halving the time for one turn should quadruple the inward force. That prediction gives students a reason to plot force against 1/T², where *T* is the time for one turn.

I close with data from four trials. Students use the slope of the line and the radius to calculate the cart’s mass. Then I show them the cart so they can check their result, 0.50 kg, against its listed mass.
