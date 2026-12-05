---
title: Release with Evidence and a Useful Handoff
description: Keep the usual Git workflow while tracking deployment, live checks, credentials, and unfinished questions separately.
sidebar:
  order: 6
---

# Release with Evidence and a Useful Handoff

A Git push moves commits to a remote branch. A hosting platform can then deploy them. Neither action alone shows that a live user flow works or that a security follow-up is complete.

## Track the states separately

For every important change, keep a short release record:

| State | What it means | Example evidence |
| --- | --- | --- |
| Local | Present in the working tree | File list or saved editor change |
| Committed | Saved in Git history | Commit hash and changed-file summary |
| Pushed | Present on the remote branch | Branch and remote-tracking status |
| Deployed | Hosting platform built or activated it | Deployment row, branch, and commit |
| Verified | A named behavior was checked in a named environment | Test output or live observation |

These states answer different questions. Include the branch, commit, environment, identity, check performed, result, and limit whenever you record a verification.

## Use a release card around the familiar workflow

1. Define the required behavior and a stopping point. Put optional checks in a follow-up list.
2. Map databases, storage, identity providers, and deployment-variable scopes for Preview and Production.
3. Test on isolated resources with the restricted runtime identity where relevant.
4. Push the Preview branch before entering settings that depend on the host recognizing that branch. Check one saved scope before adding the rest.
5. Apply Production schema and configuration deliberately, then use the usual `edit → commit → push` release path.
6. Confirm the deployment and run the short live checks that match the changed behavior.
7. Record credential rotation separately from local variable cleanup.
8. Leave a concise handoff with what passed, what did not, what was only recalled, and the first next action.

## Treat credential exposure as its own work item

In the Sketchlet session, an assistant instruction assumed that a PowerShell secret-entry option masked input when it did not. A Production owner connection was pasted into chat. The assistant should have established the shell behavior first and requested only a sanitized success line, not a transcript after secret entry.

The original handoff did not document the later live checks or owner-password rotation. Michael later recalled completing them. The course should preserve that distinction: the missing note does not prove they were skipped, while recollection alone does not establish the provider's current credential state. Never reproduce the credential in a tutorial, screenshot, or example.

The practical lesson is to keep the response and record specific: stop sharing the value, identify which provider credential was exposed without copying it, coordinate any needed invalidation with its consumers, and record what was actually done. Clearing a shell variable is not the same as rotating the credential.

## Close with a useful handoff

For a release with several environments, end with a short note:

- **Deployed:** commit, branch, and deployment status.
- **Checked:** exact flow, environment, and identity.
- **Result:** what happened, in plain language.
- **Limit:** what the check did not establish.
- **Credential follow-up:** reported, independently confirmed, or unknown.
- **Next:** one concrete action, if any remains.

The Sketchlet history contains separate releases: the five-minute rounds and palette update at `bc42644`, then Brush Slider 2.0 at `e69f8cf`. Vercel reported the slider deployment Ready, and Michael visually checked live free draw after deployment. That is evidence for the deployment and the reviewed view, not evidence that every interface or release path was tested.

**Course takeaway:** Keep add, commit, and push. Add only the checks needed to connect the code to its database, storage, identity, and users, then write down exactly what those checks established.
