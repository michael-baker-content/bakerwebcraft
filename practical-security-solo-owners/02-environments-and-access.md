---
title: A Preview Isn’t Safe Just Because It’s a Preview
description: Ari finds live registrations and real email in Preview. Map separate services, identities, and least-privilege access.
sidebar:
  label: Make Preview safe
  order: 3
---

Ari opens Workshop Desk's Preview to reproduce the cancellation problem, then notices it uses live registration data and sends real confirmation emails. Ari pauses before trying again. A safe Preview needs separate connections for the database, storage, sign-in, and other services—not just a different deployment URL.

## Two database roles, two jobs

The migration owner can change the database structure. The runtime login is the identity the deployed app uses for routine reads and writes. The runtime login should have only the permissions the app needs. In PostgreSQL, these boundaries are managed through [roles](https://www.postgresql.org/docs/current/user-manag.html) and [object privileges](https://www.postgresql.org/docs/current/ddl-priv.html).

Testing as the owner can hide a permission problem. A query may succeed because the owner can do almost anything, even though the app's restricted login cannot perform the operation. In Sketchlet, the runtime role was exercised against an isolated test database branch, and a dedicated SQL smoke check verified both required permissions and selected denials.

:::caution[Keep tests isolated]
Never point a fixture or permission-probing script at Production. Use a disposable database and storage that are separate from live resources. A Neon branch separates database changes, but it can still contain copied Production records. If those records include personal data, start from an appropriately anonymized branch; Neon describes this option in its [development branching guide](https://neon.com/branching/branching-workflows-for-development).
:::

## Make an environment map

Write the mapping before entering values into a hosting dashboard. Record names and scopes, never actual secret values.

<p class="content-table-hint">On narrow screens, scroll horizontally to compare Preview and Production. Keyboard users can focus this region and use the arrow keys.</p>
<div class="content-table-scroll content-table-scroll--wide" role="region" aria-label="Preview and Production resource map" tabindex="0">

| Resource | Preview | Production |
| --- | --- | --- |
| Database | Disposable branch with test runtime login | Live database with separate Production runtime login |
| Storage | Separate private test bucket or equivalent | Production private bucket |
| Moderator sign-in | Preview OAuth app and exact Preview callback | Production OAuth app and exact Production callback |
| App configuration | Named Preview branch settings | Production-only settings |
| Migration access | Test owner connection | Production owner connection, used deliberately |

</div>

This map makes a dangerous mismatch easier to see, such as a test database paired with Production storage or Preview OAuth credentials saved as Production settings.

:::note[Sketchlet stack connection]
Sketchlet's Vercel Preview settings need to point to its isolated Neon test branch and restricted runtime role. Ari asks whether a Vercel Preview deployment is isolated automatically. No: its settings determine which resources it connects to. Point Workshop Desk's Preview database variable to its Neon test branch, then separately map email and any storage or sign-in services; a branch does not isolate those other services.

```text
Vercel Preview     -> Neon test branch + restricted test role
Vercel Production  -> Neon live database + Production runtime role
```

Neon's [branching workflow guide](https://neon.com/branching/branching-workflows-for-development) explains how database branches can isolate development work.
:::

**Figure placeholder: Environment boundary.** Preview and Production use separate resources and runtime identities; migration-owner access is separate and deliberate.

```text
PREVIEW                         PRODUCTION
+--------------------+          +--------------------+
| Test DB + runtime  |          | Live DB + runtime  |
| Test storage       |          | Live storage       |
| Preview OAuth      |          | Production OAuth   |
+--------------------+          +--------------------+
 Migration-owner access is separate and deliberate in each environment.
```

## Set up Preview in dependency order

In this project, Vercel needed to know about the Git branch before it would accept settings scoped to that named branch. Use this order:

1. Push the isolated branch.
2. Add branch-specific settings.
3. Verify each saved scope without revealing its value.
4. Redeploy Preview.

Vercel documents how [Preview environment variables can be scoped to a Git branch](https://vercel.com/docs/environment-variables#preview-environment-variables).

Selecting both general Preview and the named branch briefly created duplicate variable entries. The lesson is to save one value, inspect its scope, and only then repeat the process for the rest. A dashboard label is not enough; check the saved value's environment and branch scope without revealing the value itself.

:::tip[Another example]
A small online shop should keep payment-provider test credentials in Preview and live credentials in Production.
:::

## Keep secret handling boring

The assistant assumed a PowerShell input option masked a secret. It did not in the user's shell. That instruction design contributed to a Production owner connection being pasted into chat. The safer process is to establish the shell first, test secret entry with dummy data, and request only a specific sanitized result.

Use descriptive labels for each credential's purpose: test database owner, Production runtime, or Production OAuth client secret. Check whether a value is present without printing it. Clearing a local variable removes one copy from the current process; it does not invalidate the provider credential.

## Try it on your own site

<details>
<summary>Self-check: Preview environment</summary>

**Question:** Ari opens a Vercel Preview. What makes it safer for testing registrations?

**Suggested answer:** Map each service and point Preview to test resources, anonymizing copied personal data where needed. A different URL does not isolate connected services by itself.
</details>

Make a Preview/Production map for your app. For each resource, write the environment, identity, variable scope, and how you will verify it. Do not put credential values in the map.

**Takeaway:** Environment isolation and least privilege turn a vague “safe Preview” into a set of concrete connections you can check.

