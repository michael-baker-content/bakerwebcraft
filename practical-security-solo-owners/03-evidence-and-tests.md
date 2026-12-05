---
title: A Green Check Doesn’t Prove the Release Works
description: A mock passes and deployment is Ready. Match each signal to what it proves, then find the gap Ari still needs to test.
sidebar:
  label: What does the green check prove?
  order: 4
---

Ari writes a browser test for Workshop Desk's cancellation form and sees it pass because the test substitutes a successful API response. The test hasn't connected to a database, so Ari still doesn't know whether the seat count changes or whether the app's restricted login can write it. "The tests passed" is incomplete: which tests, against which identity and environment, and what do they establish?

## Use a ladder of evidence

Different checks answer different questions.

<p class="content-table-hint">On narrow screens, scroll horizontally to compare each check with its limits. Keyboard users can focus this region and use the arrow keys.</p>
<div class="content-table-scroll content-table-scroll--wide" role="region" aria-label="Evidence types, what they support, and their limits" tabindex="0">

| Check | What it can support | What it cannot establish by itself |
| --- | --- | --- |
| Unit test | A function returns the expected result for given inputs | Real database permissions or browser behavior |
| SQL check using the runtime login | The tested database operations and denials work for that login | Full HTTP behavior or Production configuration |
| Browser test with mocked APIs | The interface sends expected actions and responds to mock results | Live storage, database, OAuth, or network behavior |
| Local app with test database and storage | A real request path works through the local application and isolated services | That Preview and Production use identical settings |
| Protected Preview | The deployed Preview gate and tested Preview flows work with its test resources | Production behavior |
| Production "Ready" status | The host reports a deployment is ready | Every user flow works or every follow-up is complete |
| Live user-flow check | The specific live path you tried works at that time | Untested paths, other identities, or a full security audit |

</div>

The level of evidence should match the claim. If the claim is “the new moderation message is accurate,” a focused browser regression can help. If the claim is “the app runs with restricted database access,” the test must use the runtime login. If the claim is “Production works,” check the live behavior you are describing.

:::note[Read status as deployment evidence]
Playwright's [mocking guide](https://playwright.dev/docs/mock) describes how to intercept and replace network responses; the mock's limits still apply to what the test can establish. For the Vercel example, its [CLI deployment list](https://vercel.com/docs/cli/list) lets you inspect deployment status. A `Ready` status alone does not establish that a user flow works.
:::

:::note[Sketchlet stack connection]
Sketchlet's browser/API checks used Playwright mocks, while its permission checks used the restricted PostgreSQL runtime role on an isolated Neon branch. Ari asks how to tell whether a SQL check is using the app's restricted role. Start by identifying the current role and checking one required privilege; PostgreSQL documents these [system-information and privilege-inquiry functions](https://www.postgresql.org/docs/current/functions-info.html):

```sql
SELECT current_user;
SELECT has_table_privilege(current_user, 'public.example_table', 'UPDATE');
```

Replace the example table with one from the test schema. These queries identify the connected role and check one privilege; they do not prove the whole app flow. Run them against test resources, never Production.
:::

**Figure placeholder: Evidence and limits.** Each check supports a specific claim and leaves other behavior unverified.

```text
CHECK                 CAN SUPPORT                DOES NOT PROVE BY ITSELF
Unit test             Function behavior          Browser or database behavior
Browser mock          UI action and message      Live services or network
Runtime SQL check     Tested DB permissions      Full HTTP or Production setup
Protected Preview     Tested Preview flows       Production behavior
Live flow check       This path worked now       Untested paths or identities
```

## Tests can preserve the wrong assumption

When Sketchlet's 24-color palette was reordered, the UI correctly selected Plum in the tested interaction. An existing scrolling test still assumed Black would be the last color. The first browser run reported 153 passing, one skipped, and two failing tests. The failure exposed an old test assumption, not evidence that the palette selected the wrong color.

The test assumption was corrected, and targeted reruns passed. The unit run reported 139 passing with two optional database tests skipped. The build succeeded. These results are useful when stated with their scope; they should not be compressed into “all behavior is proven.”

## Check a changed boundary, not every imaginable feature

The security update changed the database identity used by the app, so broader account and drawing flows had a reason to be checked. Still, the test plan grew without a clear finish line and setup failures added noise: one test discovery run picked up an unrelated local-notes test, and browser tests first needed Chromium installed.

Before testing, write two lists:

- **Required for this release:** flows that cross a changed boundary.
- **Follow-up:** broader checks that can wait unless a failure or new uncertainty makes them necessary now.

Read the first actionable error. A missing browser, unrelated test file, or absent test credential is setup information, not automatically an application defect.

:::tip[Another example]
In an inventory app, test that a stock adjustment persists separately from the label that reports it.
:::

## Try it on your own release

<details>
<summary>Self-check: scope of test results</summary>

**Question:** A mocked Playwright test passes and Vercel reports Ready. What is still unverified?

**Suggested answer:** Whether the deployed cancellation updates the database and completes the intended flow. A mock substitutes the response, and Ready reports deployment status; neither executes the live user flow.
</details>

For each release claim, record the result in this form:

<p class="content-table-hint">On narrow screens, scroll horizontally to read each column. Keyboard users can focus this region and use the arrow keys.</p>
<div class="content-table-scroll content-table-scroll--very-wide" role="region" aria-label="Example release evidence record" tabindex="0">

| Claim | Environment and identity | Evidence | Limit |
| --- | --- | --- | --- |
| Example: report status stays open after hide | Test Preview, admin session | Focused browser check | Mocked response; no live database check |

</div>

**Takeaway:** Tests are evidence with a scope. Name the scope whenever you share the result.

