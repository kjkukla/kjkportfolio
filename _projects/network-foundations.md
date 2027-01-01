---
layout: project-story
order: 2
card_title: "Home-Network Troubleshooting"
card_description: "A failing drive triggers an alert. This team-written guide walks home-lab administrators through the decisions that follow, from checking the storage pool to interpreting a disk test."
title: "Prosumer NAS & Home-Network Troubleshooting Guide"
description: "A decision flowchart and task-based guide for home-lab administrators investigating a TrueNAS disk-health alert."
category: "Technical writing"
medium: "Web guide"
asset: "network.webp"
alt: "Guide cover beside a diagram connecting a gateway, switch, network storage, and media files."
sample_url: "https://kjkukla.github.io/Network-Foundations/"
sample_label: "Read the guide"
permalink: /projects/network-foundations/
---

<section class="case-objective" aria-labelledby="objective">
  <h2 class="kicker" id="objective">Reader Objective</h2>
  <p>Investigate a TrueNAS drive alert, check whether the storage pool is accessible, and use the disk test results to decide what to do next.</p>
</section>

## Starting with the alert

When TrueNAS flags an unhealthy drive, a home-lab administrator has two immediate questions. Can the system still access its storage pool? What evidence would justify replacing a disk? I coauthored this guide on a four-person writing team. We designed the opening flowchart around the decisions an administrator faces with the alert still on screen.

## Writing for the next decision

Each task identifies what must be true before the reader begins, which tools they need, and what result to look for. For example, the short disk-health test ends with different next steps depending on what the test reports. That structure carries readers from observation to action and gives them a way to check their work.

We put background material where readers can consult it during a repair. A reference table distinguishes short and long disk tests, while the command reference pairs each command with its purpose and an example.
