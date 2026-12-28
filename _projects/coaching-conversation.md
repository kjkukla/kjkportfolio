---
layout: project-story
order: 0
featured: true
card_title: "The Coaching Conversation"
card_description: "Alex returned from lunch after 12:30 three days in a row. What would you say to him? Practice a supervisor’s first conversation in this 10–15 minute simulation."
title: "The Coaching Conversation"
description: "A cashier’s late return delays a coworker’s break. What can you learn from the shift log, and what do you need to ask Alex? This 10–15 minute prototype explores that decision."
category: "Supervisor training"
card_medium: "AI-generated prototype"
medium: "AI-generated prototype"
asset: "coaching-conversation.webp"
alt: "A supervisor listens to Alex across a table in the office at Cedar Market."
sample_url: "/coaching-conversation/"
sample_label: "Start the simulation"
permalink: /projects/coaching-conversation/
---

<section class="case-objective" id="case-study" aria-labelledby="project-role" tabindex="-1">
  <h2 class="kicker" id="project-role">My role in the prototype</h2>
  <p>I asked for a workplace simulation and approved the coaching concept. ChatGPT generated the scenario, dialogue, branching logic, assessment, code, illustrations, narration and supporting materials. I’m sharing this first version for review.</p>
</section>

<section class="case-objective" aria-labelledby="objective">
  <h2 class="kicker" id="objective">Learning objective</h2>
  <p>Given an incomplete shift record, a new supervisor can describe the impact of a delay, invite the employee’s account and document who will act and when they’ll review the result.</p>
</section>

<section class="case-rationale" aria-labelledby="rationale">
  <h2 id="rationale" class="kicker">Design Rationale</h2>
  <h3>What can a return time tell you?</h3>
  <p>On Tuesday, Alex returned at 12:42 for a handoff scheduled at 12:30. “You took an extra twelve minutes” sounds precise. But that statement assumes Alex left his register at noon.</p>
  <p>The simulation shows the return log first. Learners have to decide what they can say with confidence before they see the relief log. Once both records are available, they can check the length of Alex’s lunch and decide who can prevent another delay.</p>

  <h3>Can a supervisor recover from a poor start?</h3>
  <p>If a supervisor raises the issue in front of a coworker, Alex asks who else thinks he took extra time. The learner can acknowledge the mistake, check the record with him and repair the conversation.</p>
  <p>The setting, opening, response and coverage plan lead to four possible endings. A supervisor can fix tomorrow’s schedule and still leave Alex worried about his reputation.</p>
</section>

<h2>What does the assessment measure?</h2>

<p>In a second scenario, the night desk receives two inventory counts late. Can the learner tell when Sam sent them? The learner makes five decisions before seeing feedback. Four correct answers earn a practice certificate. Learners can retry the assessment without repeating the conversation.</p>

<p>The 80% threshold is a starting point for this prototype. A learner could miss the question about privacy and still pass. One question for a pilot is whether handling the conversation privately should be required for completion.</p>

<h2>What still needs testing?</h2>

<p>Cedar Market and its employees are fictional. A first review with supervisors could check whether the dialogue sounds natural and whether a backup cashier would be available. A role-play would then show how a learner opens the conversation without suggested answers. No workplace results have been collected.</p>

<p>The prototype runs in a browser using HTML, CSS and JavaScript. Each stage has optional narration and captions. Progress stays in the learner’s browser.</p>

<p><a class="text-link" href="{{ '/assets/docs/coaching-design-and-storyboard.pdf' | relative_url }}">Read the design brief and storyboard (PDF)</a></p>

<p><a class="text-link" href="{{ '/assets/docs/coaching-facilitator-guide.pdf' | relative_url }}">Get the facilitator guide and scoring rubric (PDF)</a></p>

<p><a class="text-link" href="{{ '/coaching-conversation/' | relative_url }}">Start the simulation</a></p>
