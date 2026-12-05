---
title: Model Behavior Before Changing the System
description: Define what moderation actions change, and make the interface explain those changes accurately.
sidebar:
  order: 2
---

# Model Behavior Before Changing the System

Before changing a database, deployment, or permission, write down what the user action is supposed to do. This catches a class of mistakes that code review alone can miss: the interface can describe a state change that the application did not make.

## The Sketchlet rule

Timed drawings can be visible or hidden. Reports can be open or resolved. These are separate pieces of state.

| Action | Drawing visibility | Report status |
| --- | --- | --- |
| Hide a drawing | Changes to hidden | Stays as it was |
| Restore a drawing | Changes to visible | Stays as it was |
| Resolve a report | Stays as it was | Changes to resolved |

Reporting does not automatically hide a drawing. Restoring a drawing does not reopen a resolved report. Resolving a report does not restore or hide its drawing.

This table is a small state model. It is a plain-language description of what the application should do for each action. It gives the developer, assistant, and tester a shared reference before they discuss implementation.

## The code worked; the message did not

The moderation implementation already treated visibility and report status independently. A later review found that the confirmation text incorrectly implied that a report remained open after a visibility change. That was wrong when an administrator was reviewing a report that had already been resolved.

The fix changed the message to say that report status was unchanged. A mocked browser regression covered the three review images and the separate hide, restore, and resolve actions, including later moderation of a resolved report. Four focused browser checks were reported passing.

That was a product improvement, not a repair to broken state transitions. The interface now describes the result more accurately, and the regression helps keep the rule clear as the review flow changes.

## Turn a rule into a test plan

For each action, list:

1. The starting state.
2. The field or behavior that should change.
3. The state that must remain unchanged.
4. What a visitor and an administrator should see afterward.

For example, after hiding a drawing, check that it disappears from public views while the report stays open or resolved exactly as before. After resolving a report, check that the drawing remains visible or hidden exactly as before.

The interface test used mocked API responses. It can establish that the browser sends the intended action and explains its result for the states represented in the mock. It does not prove that the live database permissions or Production endpoints behave correctly. Those need separate checks in an isolated environment.

## Try it on your own feature

Choose one action in your site that affects more than one thing. Write a two-column list: what changes, and what must not change. Then check whether the confirmation message names the real outcome rather than guessing at related state.

**Takeaway:** A precise product rule makes implementation, tests, and interface wording easier to align.

[Next: Separate environments, identities, and permissions](/02-environments-and-access/)
