---
layout: project-story
order: 3.5
wide: true
card_title: "Completing the square"
card_description: "Why can 3x² − 6x equal −3 but never −4? Watch a five-minute example, move a line across a parabola, then try a new equation."
title: "Completing the Square"
description: "In this high school algebra lesson, students complete the square to find when 3x² − 6x = t has no real solutions."
category: "Instructional design"
medium: "Video and interactive lesson"
asset: "completing-the-square.webp"
alt: "The equation 3x² − 6x = t beside a parabola with vertex (1, −3). The line t = −4 lies below it."
sample_url: "/projects/completing-the-square/#video"
sample_label: "Watch the Lesson"
lesson_url: "/completing-the-square/"
permalink: /projects/completing-the-square/
---

<figure id="video" class="lesson-video lesson-example">
  <h2 class="kicker">01 <span class="sep">/</span> Worked example</h2>
  <video controls playsinline preload="metadata" width="1600" height="900"
         aria-label="Completing the square, a five-minute worked example with on-screen text"
         aria-describedby="film-caption"
         poster="{{ '/assets/portfolio/completing-the-square-poster.jpg' | relative_url }}"
         src="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}">
    <a href="{{ '/assets/portfolio/completing-the-square.mp4' | relative_url }}">Open the video</a>
  </video>
  <figcaption id="film-caption"><span>5 min · On-screen text only</span><a href="{{ page.lesson_url | relative_url }}#worked">Read the worked solution</a></figcaption>
</figure>

<script>
  // The fragment link still reaches the native controls without JavaScript.
  (() => {
    const film = document.querySelector('#video video');
    const watch = document.querySelector('.case-hero a[href$="#video"]');
    watch?.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      film.play().catch(() => film.focus());
    });
    // A portfolio card can also link straight to the player.
    if (location.hash === '#video') film.play().catch(() => {});
  })();
</script>

<div class="lesson-practice">
  <section aria-labelledby="practice-heading">
    <h2 id="practice-heading" class="kicker">02 <span class="sep">/</span> Interactive lesson</h2>
    <p>Complete the square step by step. Move the line to see when it meets the curve.</p>
    <a class="text-link" href="{{ page.lesson_url | relative_url }}">Start practicing →</a>
  </section>
  <section aria-labelledby="exit-heading">
    <h2 id="exit-heading" class="kicker">03 <span class="sep">/</span> Exit ticket</h2>
    <p>Try a new equation on your own. Answer three questions and check your reasoning.</p>
    <a class="text-link" href="{{ page.lesson_url | relative_url }}#exit-ticket">Take the exit ticket →</a>
  </section>
</div>

<p class="kicker lesson-case" id="case-study" tabindex="-1">Case study <span class="sep">/</span> Instructional design</p>

## What makes −3 different from −4?

A student who knows that a real square cannot be negative might assume the same is true of 3x² − 6x. I ask students to predict an answer, then substitute *x* = 1. If the expression can reach −3, how much lower can it go?

## Where does the 1 come from?

I show the division by 3 under every term, including the *t* on the right. Then I slow down at a common source of confusion. Students halve −2 and square the result to get 1. They add 1 to both sides, then rewrite the left side as (x − 1)². Expanding that square shows why they only need to add 1 once.

## How can students check their reasoning?

Students move a horizontal line from −4 to −3. When the line just touches the curve, the single point of contact gives them a value of *x* to substitute into the original equation. That check explains why the inequality must be strict.

For the exit ticket, I change the equation to x² − 4x = k. Students complete the square, identify the values of *k* that rule out real solutions, and explain why the boundary itself gives one solution. If a student includes the boundary, the feedback explains why a square equal to zero gives one real solution.
