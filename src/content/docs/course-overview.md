---
title: Practical Security for Solo Website Owners
description: A five-part course on behavior, environments, evidence, interface choices, and releases for developers building with an AI assistant.
sidebar:
  label: Course overview
  order: 1
---

# Practical Security for Solo Website Owners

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

1. [Model behavior before changing the system](/01-model-behavior/)
2. [Separate environments, identities, and permissions](/02-environments-and-access/)
3. [Test the claim you want to make](/03-evidence-and-tests/)
4. [Improve the interface without changing its meaning](/04-interface-and-visual-review/)
5. [Release with evidence and a useful handoff](/05-release-and-handoff/)

Each lesson includes a Sketchlet example and a short exercise you can apply to your own site. The pages are organized for a Starlight docs site; they can be copied under `src/content/docs/` in a Starlight project. Each page has a title and description in frontmatter, and the lesson files are numbered for a stable order.

## How to follow the case study

The examples come from related but separate updates. Timed moderation and database-role work formed the security release. The five-minute rounds and palette order shipped later as `bc42644`. Brush Slider 2.0 shipped later still as `e69f8cf`, and the live free-draw interface was visually reviewed after deployment. The course uses those UI changes to explain testing and visual judgment; it does not present them as part of the original security deployment.

One gap is kept visible throughout: the original security handoff did not document the later live checks or owner-password rotation. Michael later recalled completing them. That recollection is not treated as proof of current provider state, and the missing note is not treated as proof that the work was skipped.

The examples never require sharing a real credential. Use unmistakably fake values in demonstrations and screenshots.
