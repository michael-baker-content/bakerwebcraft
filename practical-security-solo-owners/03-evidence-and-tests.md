---
title: Test the Claim You Want to Make
description: Match each test result to the behavior, identity, and environment it can actually establish.
sidebar:
  order: 4
---

# Test the Claim You Want to Make

“The tests passed” is incomplete. Which tests? Against which identity? In which environment? What does the result support, and what remains unchecked?

## Use a ladder of evidence

Different checks answer different questions.

| Check | What it can support | What it cannot establish by itself |
| --- | --- | --- |
| Unit test | A function returns the expected result for given inputs | Real database permissions or browser behavior |
| SQL check using the runtime login | The tested database operations and denials work for that login | Full HTTP behavior or Production configuration |
| Browser test with mocked APIs | The interface sends expected actions and responds to mock results | Live storage, database, OAuth, or network behavior |
| Local app with test database and storage | A real request path works through the local application and isolated services | That Preview and Production use identical settings |
| Protected Preview | The deployed Preview gate and tested Preview flows work with its test resources | Production behavior |
| Production “Ready” status | The host reports a deployment is ready | Every user flow works or every follow-up is complete |
| Live user-flow check | The specific live path you tried works at that time | Untested paths, other identities, or a full security audit |

The level of evidence should match the claim. If the claim is “the new moderation message is accurate,” a focused browser regression can help. If the claim is “the app runs with restricted database access,” the test must use the runtime login. If the claim is “Production works,” check the live behavior you are describing.

## Tests can preserve the wrong assumption

When Sketchlet's 24-color palette was reordered, the UI correctly selected Plum in the tested interaction. An existing scrolling test still assumed Black would be the last color. The first browser run reported 153 passing, one skipped, and two failing tests. The failure exposed an old test assumption, not evidence that the palette selected the wrong color.

The test assumption was corrected, and targeted reruns passed. The unit run reported 139 passing with two optional database tests skipped. The build succeeded. These results are useful when stated with their scope; they should not be compressed into “all behavior is proven.”

## Check a changed boundary, not every imaginable feature

The security update changed the database identity used by the app, so broader account and drawing flows had a reason to be checked. Still, the test plan grew without a clear finish line and setup failures added noise: one test discovery run picked up an unrelated local-notes test, and browser tests first needed Chromium installed.

Before testing, write two lists:

- **Required for this release:** flows that cross a changed boundary.
- **Follow-up:** broader checks that can wait unless a failure or new uncertainty makes them necessary now.

Read the first actionable error. A missing browser, unrelated test file, or absent test credential is setup information, not automatically an application defect.

## Try it on your own release

For each release claim, record the result in this form:

| Claim | Environment and identity | Evidence | Limit |
| --- | --- | --- | --- |
| Example: report status stays open after hide | Test Preview, admin session | Focused browser check | Mocked response; no live database check |

**Takeaway:** Tests are evidence with a scope. Name the scope whenever you share the result.

[Next: Improve the interface without changing its meaning](/04-interface-and-visual-review/)
