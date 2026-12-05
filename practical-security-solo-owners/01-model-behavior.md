---
title: The Seat Is Free. Why Is the Workshop Still Full?
description: Ari's cancellation says complete, but the seat is still unavailable. Model seat and refund states before changing the system.
sidebar:
  label: The seat is still full
  order: 2
---

At Workshop Desk, Ari is trying to free a cancelled seat before the next session fills. The page says the reservation is cancelled, but the seat remains unavailable and the payment refund is still pending. Ari isn't sure which records the cancellation should change. That uncertainty is the cue to define the state changes before adjusting the database or wording.

Sketchlet's moderation flow shows the same modeling problem in a different product setting.

## The Sketchlet rule

Timed drawings can be visible or hidden. Reports can be open or resolved. These are separate pieces of state.

<p class="content-table-hint">On narrow screens, scroll horizontally to compare the columns. Keyboard users can focus this region and use the arrow keys.</p>
<div class="content-table-scroll" role="region" aria-label="Moderation actions and the state fields they change" tabindex="0">

| Action | Drawing visibility | Report status |
| --- | --- | --- |
| Hide a drawing | Changes to hidden | Stays as it was |
| Restore a drawing | Changes to visible | Stays as it was |
| Resolve a report | Stays as it was | Changes to resolved |

</div>

Reporting does not automatically hide a drawing. Restoring a drawing does not reopen a resolved report. Resolving a report does not restore or hide its drawing.

This table is a small state model. It is a plain-language description of what the application should do for each action. It gives the developer, assistant, and tester a shared reference before they discuss implementation.

**Figure placeholder: Independent state fields.** Each moderation action changes only the named field; the other stays as it was.

```text
ACTION             DRAWING VISIBILITY       REPORT STATUS
Hide drawing       hidden                   unchanged
Restore drawing    visible                  unchanged
Resolve report     unchanged                resolved
```

## The code worked; the message did not

The moderation implementation already treated visibility and report status independently. A later review found that the confirmation text incorrectly implied that a report remained open after a visibility change. That was wrong when an administrator was reviewing a report that had already been resolved.

The fix changed the message to say that report status was unchanged. A mocked browser regression covered the three review images and the separate hide, restore, and resolve actions, including later moderation of a resolved report. Four focused browser checks were reported passing.

That was a product improvement, not a repair to broken state transitions. The interface now describes the result more accurately, and the regression helps keep the rule clear as the review flow changes.

:::note[Sketchlet stack connection]
The moderation rule crosses Sketchlet's vanilla JavaScript interface, its API, and PostgreSQL on Neon. Ari's question is whether cancelling a seat should also issue a refund. Ari can define the rule this way: an accepted cancellation releases the seat; refund status stays separate and changes to complete only after the payment provider confirms it. The browser regression checks the request and message for mocked states; database and runtime-role checks answer separate questions about persisted state and permissions.
:::

## Turn a rule into a test plan

For each action, list:

1. The starting state.
2. The field or behavior that should change.
3. The state that must remain unchanged.
4. What a visitor and an administrator should see afterward.

For example, after hiding a drawing, check that it disappears from public views while the report stays open or resolved exactly as before. After resolving a report, check that the drawing remains visible or hidden exactly as before.

The interface test used mocked API responses, a technique supported by [Playwright's network-mocking tools](https://playwright.dev/docs/mock). It can establish that the browser sends the intended action and explains its result for the states represented in the mock. It does not prove that the live database permissions or Production endpoints behave correctly. Those need separate checks in an isolated environment.

:::tip[Another example]
In a repair-ticket app, closing a ticket should not automatically mark the device as repaired.
:::

## Try it on your own feature

<details>
<summary>Self-check: cancellation and refund state</summary>

**Question:** Ari accepts a cancellation while the provider is still processing the refund. What should Workshop Desk do?

**Suggested answer:** Release the seat, and keep the refund pending until the provider confirms it. Releasing a seat does not prove the provider returned the money, and deleting the attendee record is not needed to release a seat.
</details>

Choose one action in your site that affects more than one thing. Write a two-column list: what changes, and what must not change. Then check whether the confirmation message names the real outcome rather than guessing at related state.

**Takeaway:** A precise product rule makes implementation, tests, and interface wording easier to align.

