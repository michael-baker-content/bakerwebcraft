# Preparing for Webcraft: authoring kit

This file contains reusable content patterns for the planned foundation class. It is an authoring aid, not a published lesson. Keep examples generic and clearly label anything fictional or illustrative. Use Workshop Desk only when a story example makes a concept easier to understand; do not make its details requirements for the learner's own site.

## Course sequence

The initial course plan has four lessons:

1. **How a website reaches your browser** — pages, browsers, servers, domains, and hosting.
2. **Finding your way around a project** — folders, HTML, CSS, JavaScript, assets, and configuration.
3. **Make a change and preview it** — a small edit, a local preview, and a browser review.
4. **Keep track and publish carefully** — Git's purpose and the relationship between local, preview, and published versions.

The class prepares learners for the existing security course. It should explain vocabulary and workflows without expanding into deep security, infrastructure, or vendor setup lessons.

## Lesson page template

Copy this structure for each lesson and replace the bracketed prompts. Keep each lesson focused on one practical question.

```mdx
---
title: [Lesson title]
description: [One sentence describing the learner outcome.]
sidebar:
  label: [Short navigation label]
---

## In this lesson

[State the practical question this lesson answers and why it matters.]

## The idea

[Explain the concept in plain language. Introduce technical terms when they become useful.]

## Guided example

[Walk through one small, clearly labeled sample. Do not imply that fictional values or code come from a real project.]

## Try it

[Give the learner a safe, bounded activity. State what they need and what they should be able to observe.]

## Check your understanding

1. [Ask a question that checks the main distinction or relationship.]
2. [Ask the learner to apply the idea to a different example.]

## Takeaway

[Summarize the one idea to carry into the next lesson.]

## Next

[Link to the next lesson or back to the class overview.]
```

## Practice activity template

Use this when a lesson needs an activity that can be completed without deploying a site or connecting an account.

### Goal

[Name the small thing the learner will be able to identify, sketch, or explain.]

### You need

[List the sample files or information. Prefer a provided excerpt or a fictional scenario over requiring a personal project.]

### Steps

1. [One observable action.]
2. [One comparison or decision.]
3. [One short note the learner records.]

### Compare your result

[Offer a concise model answer and explain what could reasonably differ.]

### Safety note

[Mention any boundary relevant to the activity, such as using sample data and avoiding live production changes.]

## Concept card template

Use a compact card when a learner needs to distinguish related terms without interrupting the lesson flow.

| Term | Plain-language meaning | Example in this lesson |
| --- | --- | --- |
| [Term] | [Short explanation without circular wording.] | [A concrete, generic example.] |

## Editorial checks

- Keep the example stack small and explain the role each tool plays.
- Separate what the learner can see in a browser from what requires inspecting files or configuration.
- Mark sample code, fictional project details, and expected outputs clearly.
- Explain local, preview, and published states before asking learners to compare them.
- Offer a no-setup path through every activity.
- End with a short bridge explaining why the concept matters in the security course.
