---
title: Practical Security for Solo Website Owners
description: A five-part course on behavior, environments, evidence, interface choices, and releases for developers building with an AI assistant.
sidebar:
  label: Course overview
  order: 1
---

This course follows a small website update through the decisions that mattered: define what moderation actions mean, isolate the services they touch, test the permissions the app actually uses, make the interface clear, and record what the release evidence says.

The examples come from Sketchlet, a daily drawing site built with vanilla JavaScript and Canvas, Vercel, Neon Postgres, private object storage, and separate sign-in for site moderation. The lessons are written for developers who can edit code and use Git but do not work in infrastructure every day.

## What you will learn

- Describe a product rule precisely before changing the database or deployment.
- Separate the database account used by the running app from the more powerful account used for migrations.
- Keep test and Production databases, storage, authentication, and deployment settings distinct.
- Match each claim to the evidence that can support it.
- Use automated tests and visual review for the different questions they answer.
- Work with an AI assistant without exposing secrets or losing track of what is local, committed, pushed, deployed, and checked.

## The five lessons

1. [The Seat Is Free. Why Is the Workshop Still Full?](/01-model-behavior/)
2. [A Preview Isn’t Safe Just Because It’s a Preview](/02-environments-and-access/)
3. [A Green Check Doesn’t Prove the Release Works](/03-evidence-and-tests/)
4. [Tell People What Actually Happened](/04-interface-and-visual-review/)
5. [Ready to Deploy. Ready to Trust?](/05-release-and-handoff/)

**Capstone:** [Could You Ship Afi’s Fix?](/course-capstone/)

**Figure placeholder: Course path.** The sequence moves from a precise rule through environment setup, evidence, and interface review to a verified handoff.

```text
[01 Define behavior] -> [02 Isolate environments] -> [03 Match evidence]
                                                        |
                                                        v
 [05 Verify + hand off] <- [04 Review the interface]
```

Each lesson includes a Sketchlet example and a short exercise you can apply to your own site. The published course is built with Astro and Starlight, and its lessons use local MDX components for assessments, figures, and media. The prose is reusable, but copying a page alone will not bring those components into another project. For a different Starlight site, point readers to the [experimental Advanced Starlight Starter preview](https://michael-baker-content.github.io/starlight-docs/) and [starter source](https://github.com/michael-baker-content/starlight-docs/tree/main/starter-template) rather than suggesting the course pages are a drop-in template.

To practice transferring the ideas, the lessons follow Afi (she/they), the solo maintainer of a fictional community workshop registration site called Workshop Desk. Her young son Clay is also a student in the class, alongside other novice magic users. For this example, Afi uses Vercel for deployments and Neon/Postgres for registration data; the site's interface, storage, email, and sign-in stack are left open. Each module starts with a problem Afi is facing, answers a practical question about it, then connects the lesson to Sketchlet's actual implementation and another short example.

## If you are building a similar course

Use Workshop Desk as a prompt for adapting the lesson structure to your own project, not as a source of facts about your system. A useful pattern is: **product decision → relevant stack component → evidence gathered → limit of that evidence**. Replace Sketchlet's tools and providers with your own, and label illustrative snippets so readers can distinguish them from your actual source code.

## How to follow the case study

The examples come from related but separate updates. Timed moderation and database-role work formed the security release. The five-minute rounds and palette order shipped later as `bc42644`. Brush Slider 2.0 shipped later still as `e69f8cf`, and the live free-draw interface was visually reviewed after deployment. The course uses those UI changes to explain testing and visual judgment; it does not present them as part of the original security deployment.

One gap is kept visible throughout: the original security handoff did not document the later live checks or owner-password rotation. Michael later recalled completing them. That recollection is not treated as proof of current provider state, and the missing note is not treated as proof that the work was skipped.

The examples never require sharing a real credential. Use unmistakably fake values in demonstrations and screenshots.
