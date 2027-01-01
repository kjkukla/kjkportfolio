---
layout: project-story
order: 1.5
wide: true
card_title: "Course Certificates API"
card_description: "A learner finishes every lesson. Should the training portal issue a certificate? Try the API with three sample enrollments, then preview and download a certificate."
title: "Course Certificates API"
description: "A developer guide for a sample training portal, with a request simulator, tested cURL and Python examples, and an OpenAPI definition."
category: "Technical writing"
medium: "API documentation"
asset: "course-certificates.webp"
alt: "The Course Certificates API guide alongside a PUT request and the JSON record returned when a certificate is first issued."
sample_url: "/course-certificates/"
sample_label: "Try the guide"
permalink: /projects/course-certificates-api/
---

<section class="case-objective" aria-labelledby="objective">
  <h2 class="kicker" id="objective">Reader Objective</h2>
  <p>Use the API to check whether a learner qualifies for a certificate, identify any unmet requirements, and retry an interrupted request without issuing a duplicate.</p>
</section>

<p><a class="text-link" href="{{ '/course-certificates/guide.pdf' | relative_url }}">Read the five-page PDF</a></p>

## What does a successful request tell us?

A learner finishes all eight lessons in a workplace safety course and scores 74% on the assessment. The portal asks the API whether the learner qualifies for a certificate. The response starts with **200 OK**. What should the portal display?

I built this example around a distinction that’s easy to miss. The status tells the developer that the lookup succeeded. The field `eligible` tells the portal whether to offer a certificate. In this case, the learner needs at least 80%, so the useful next step is to offer a retake.

## What happens if the connection drops?

A request to issue a certificate can reach the server even if the response never reaches the app. To show developers how to recover, I put a repeatable example in the guide. They can send the same request twice and compare the certificate ID and issue time. Both stay the same.

## How does the record become a certificate?

Choose **Issue certificate** in the [browser simulator]({{ '/course-certificates/' | relative_url }}#try). The preview uses the fictional learner’s name, the course title, and the ID and issue date from the response. Download a PDF in English or Spanish, or return in the same browser to retrieve the saved certificate.

The local Python service stores certificates in SQLite and provides a separate PDF endpoint. Developers who want to test their own code can run the example service locally and compare its responses with the [OpenAPI definition]({{ '/course-certificates/openapi.json' | relative_url }}).
