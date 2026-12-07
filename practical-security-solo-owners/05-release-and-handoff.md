---
title: Ready to Deploy. Ready to Trust?
description: Afi's deployment says Ready, but the cancellation flow is untested. Record deployed behavior, evidence, limits, and next steps.
sidebar:
  label: Ready to deploy. Ready to trust?
  order: 6
---

Afi pushes a fix for Workshop Desk's seat count. The host reports the deployment is Ready, but Afi hasn't tried a registration or cancellation on the deployed site. The release may be deployed; Afi still needs evidence that the user flow works and a handoff that records what remains unknown.

## Track the states separately

For every important change, keep a short release record:

<p class="content-table-hint">On narrow screens, scroll horizontally to compare release states. Keyboard users can focus this region and use the arrow keys.</p>
<div class="content-table-scroll content-table-scroll--wide" role="region" aria-label="Release states and the evidence for each one" tabindex="0">

| State | What it means | Example evidence |
| --- | --- | --- |
| Local | Present in the working tree | File list or saved editor change |
| Committed | Saved in Git history | Commit hash and changed-file summary |
| Pushed | Present on the remote branch | Branch and remote-tracking status |
| Deployed | Hosting platform built or activated it | Deployment row, branch, and commit |
| Verified | A named behavior was checked in a named environment | Test output or live observation |

</div>

These states answer different questions. Include the branch, commit, environment, identity, check performed, result, and limit whenever you record a verification.

:::note[Sketchlet stack connection]
Sketchlet's release evidence joins the Git commit, the Vercel deployment, the matching Neon and storage environment, and the live free-draw check. Afi asks whether Vercel's `Ready` status is enough to close the Workshop Desk release. It confirms deployment status, but does not establish that the cancellation flow, database update, or email path works. Record the deployment and each check separately.
:::

**Figure placeholder: Release stages.** Each stage has its own evidence; a push does not prove deployment or verification.

```text
[LOCAL] -> [COMMITTED] -> [PUSHED] -> [DEPLOYED] -> [VERIFIED]
 saved      commit hash    remote ref   deploy row    named check + limit
```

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

:::caution[If a credential is exposed]
Stop sharing the value, identify which provider credential was exposed without copying it, coordinate any needed invalidation with its consumers, and record what was actually done. Clearing a shell variable is not the same as rotating the credential. The [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) covers credential rotation and revocation approaches; the provider's own instructions determine the exact steps for a specific credential.
:::

## Close with a useful handoff

<details>
<summary>Self-check: deployment versus verification</summary>

**Question:** Vercel says the deployment is Ready. What should Afi record before claiming the cancellation release is verified?

**Suggested answer:** Record deployment status separately, then name the cancellation flow checked on the deployed site, its environment and identity, result, and limits. Ready alone does not confirm registration, cancellation, and email.
</details>

For a release with several environments, end with a short note:

- **Deployed:** commit, branch, and deployment status.
- **Checked:** exact flow, environment, and identity.
- **Result:** what happened, in plain language.
- **Limit:** what the check did not establish.
- **Credential follow-up:** reported, independently confirmed, or unknown.
- **Next:** one concrete action, if any remains.

The Sketchlet history contains separate releases: the five-minute rounds and palette update at `bc42644`, then Brush Slider 2.0 at `e69f8cf`. Vercel reported the slider deployment Ready, and Michael visually checked live free draw after deployment. That is evidence for the deployment and the reviewed view, not evidence that every interface or release path was tested.

:::tip[Another example]
A digital-download shop should separately verify its sandbox purchase flow and the published download handoff.
:::

**Course takeaway:** Keep add, commit, and push. Add only the checks needed to connect the code to its database, storage, identity, and users, then write down exactly what those checks established.
