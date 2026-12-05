---
title: Could You Ship Ari’s Fix?
description: "Work through Ari’s cancellation release: model states, check environments, judge evidence, improve the message, and write the handoff."
sidebar:
  label: Ari’s release challenge
---

This capstone brings Ari's Workshop Desk problem through all five course themes. It is a practice worksheet, not an auto-graded exam: write your answers in your own notes, then compare them with the review prompts. The scenario is fictional. Do not use real credentials, personal data, or live services while practicing.

## The situation

Workshop Desk uses Vercel for deployments and Neon/Postgres for registration data. Other services are unspecified. An attendee cancels a place in a workshop. The interface says the reservation is cancelled, but the place still appears full and the refund is pending. Ari changes the cancellation logic and prepares a Preview deployment.

The available release evidence is:

- A Playwright browser test passes with a mocked API response.
- A SQL check using the restricted runtime role passes on a disposable Neon branch.
- Vercel reports the Preview deployment as Ready.
- No one has yet tried cancellation through the deployed Preview.
- Email, storage, and sign-in have not been mapped for Preview.

## Your release review

Work through each task and write a short artifact. The artifacts should let another developer understand the decision without needing a meeting.

### 1. State rule

Write what an accepted cancellation changes and what must remain separate. Include the seat and payment states, and identify when the refund may be called complete.

**Artifact:** one or two sentences, or a small state table.

### 2. Environment boundary

Create a Preview/Production map for the database and runtime identity. Add rows for email, storage, sign-in, and deployment settings even though the scenario does not specify their providers. Mark each as `test`, `production`, or `unknown—must verify`. Note that a database branch can still contain copied personal data.

**Artifact:** a resource map with no secret values.

### 3. Evidence and next check

For each of the evidence bullets above, state what it supports and one thing it does not establish. Then choose the next check that most directly closes the release gap.

**Artifact:** an evidence table with columns for check, supports, limit, and next action.

### 4. Interface wording

Write the message the attendee should see while the refund is pending. Include what changed and what remains unresolved. State one way to ensure the same information is available to keyboard and screen-reader users.

**Artifact:** one status message and one accessibility check.

### 5. Handoff

Draft a short release note with the branch/commit placeholder, deployment state, checks performed, results, limits, and next action. Keep unknown items explicit. Do not claim that the release is verified merely because the deployment is Ready.

**Artifact:** a release card someone else can act on.

## Self-review rubric

Choose one level per row. `Clear` means another person can act on your artifact without guessing. `In progress` means the idea is present but important details are missing. `Not yet` means the artifact makes an unsupported assumption or leaves the decision unstated.

<p class="content-table-hint">On narrow screens, scroll horizontally to compare the rubric levels. Keyboard users can focus this region and use the arrow keys.</p>
<div class="content-table-scroll content-table-scroll--very-wide" role="region" aria-label="Capstone self-review rubric" tabindex="0">

| Area | Clear | In progress | Not yet |
| --- | --- | --- | --- |
| State rule | Seat release and refund confirmation are separate states | One state is defined; the other is vague | Cancellation is treated as proof of a completed refund |
| Environment map | Preview resources and identity are identified; unknown services are flagged; copied data is considered | Some resources or scopes are missing | Preview is assumed isolated because its URL or branch differs |
| Evidence | Each result is matched to its scope and limit; the next check targets the deployed gap | Results are listed without clear limits or next check | Mock, SQL check, or Ready status is used to claim the whole flow works |
| Interface | Message accurately states cancellation and pending refund; equivalent accessible feedback is considered | Message is understandable but misses a state or access path | Wording promises a refund or hides its status |
| Handoff | State, evidence, limits, unknowns, and next action are explicit | A few fields are missing | Ready is presented as complete verification |

</div>

## Compare your reasoning

<details>
<summary>Show a possible review</summary>

The accepted cancellation releases the seat. The refund remains pending until the payment provider confirms completion. Preview should use a disposable database branch and restricted test runtime role, with data anonymized when needed. Email, storage, and sign-in remain unknown until mapped and checked; do not send tests to Production services.

The mocked browser test supports the interface behavior for its substituted response. The SQL check supports the privileges exercised by that role on that test branch. Ready supports deployment status. None of these confirms the deployed cancellation path, so the next check is a deliberate cancellation in Preview using test resources, followed by inspection of the resulting seat and payment states. The attendee message could say, “Your reservation is cancelled. Your refund is pending.” Make the status available in the page's accessible reading order and verify it with keyboard and assistive-technology review.

A good handoff names the commit and deployment, the Preview identity and resources used, the exact flow checked and result, any limits, unknown service mappings, and the next action. Replace these suggestions with evidence you actually collected.
</details>

## Keep going

Use the five lesson exercises to adapt these artifacts to your own project. If you are building a course, reuse the pattern: scenario → decision → evidence → limit → learner artifact. Starlight's Markdown components such as asides and disclosure blocks can keep optional explanations close to the exercise without interrupting the main lesson.
