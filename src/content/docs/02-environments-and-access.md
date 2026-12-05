---
title: Separate Environments, Identities, and Permissions
description: Map Preview and Production resources, and give the running app a narrower database identity than the migration process.
sidebar:
  order: 3
---

# Separate Environments, Identities, and Permissions

A deployment is not just code. The app also connects to a database and storage, and it may rely on an identity provider. Preview and Production need their own settings for those services.

## Two database roles, two jobs

The migration owner can change the database structure. The runtime login is the identity the deployed app uses for routine reads and writes. The runtime login should have only the permissions the app needs.

Testing as the owner can hide a permission problem. A query may succeed because the owner can do almost anything, even though the app's restricted login cannot perform the operation. In Sketchlet, the runtime role was exercised against an isolated test database branch, and a dedicated SQL smoke check verified both required permissions and selected denials.

Never point a fixture or permission-probing script at Production. A test needs a disposable database and storage that are separate from live resources.

## Make an environment map

Write the mapping before entering values into a hosting dashboard. Record names and scopes, never actual secret values.

| Resource | Preview | Production |
| --- | --- | --- |
| Database | Disposable branch with test runtime login | Live database with separate Production runtime login |
| Storage | Separate private test bucket or equivalent | Production private bucket |
| Moderator sign-in | Preview OAuth app and exact Preview callback | Production OAuth app and exact Production callback |
| App configuration | Named Preview branch settings | Production-only settings |
| Migration access | Test owner connection | Production owner connection, used deliberately |

This map makes a dangerous mismatch easier to see, such as a test database paired with Production storage or Preview OAuth credentials saved as Production settings.

## Set up Preview in dependency order

In this project, Vercel needed to know about the Git branch before it would accept settings scoped to that named branch. The clearer order was: push the isolated branch, add branch-specific settings, verify each saved scope, then redeploy Preview.

Selecting both general Preview and the named branch briefly created duplicate variable entries. The lesson is to save one value, inspect its scope, and only then repeat the process for the rest. A dashboard label is not enough; check the saved value's environment and branch scope without revealing the value itself.

## Keep secret handling boring

The assistant assumed a PowerShell input option masked a secret. It did not in the user's shell. That instruction design contributed to a Production owner connection being pasted into chat. The safer process is to establish the shell first, test secret entry with dummy data, and request only a specific sanitized result.

Use descriptive labels for each credential's purpose: test database owner, Production runtime, or Production OAuth client secret. Check whether a value is present without printing it. Clearing a local variable removes one copy from the current process; it does not invalidate the provider credential.

## Try it on your own site

Make a Preview/Production map for your app. For each resource, write the environment, identity, variable scope, and how you will verify it. Do not put credential values in the map.

**Takeaway:** Environment isolation and least privilege turn a vague “safe Preview” into a set of concrete connections you can check.

[Next: Test the claim you want to make](/03-evidence-and-tests/)
