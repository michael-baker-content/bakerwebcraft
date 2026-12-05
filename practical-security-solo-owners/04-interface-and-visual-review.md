---
title: Improve the Interface Without Changing Its Meaning
description: Use clear wording, surrounding contrast, shared controls, and visual review to improve a security-sensitive interface.
sidebar:
  order: 5
---

# Improve the Interface Without Changing Its Meaning

Security and interface design meet wherever a person has to choose an action or understand its result. A correct server response can still leave a moderator uncertain if the message describes the wrong state.

## Make action feedback match the rule

Sketchlet's moderation logic already kept drawing visibility and report status independent. The UI correction in [lesson 1](/01-model-behavior/) brought its success message in line with that behavior, including when an administrator reviewed an already-resolved report.

That is a small change with a clear purpose: say what this action changed, and do not claim that it changed another state.

## Keep the chosen ink visible

The original brush-size preview could blend into the slider area when the selected ink color was close to the background. Changing the selected ink would have changed the user's choice. Instead, Brush Slider 2.0 gave the preview a split cream-and-charcoal tile so light and dark colors had a contrasting area to sit on.

The control also uses a recessed lavender rail, a cream beveled thumb, and a fixed-width pixel readout above the rail. SVG outlines help preserve circle, square, and rough brush shapes while leaving the selected ink unchanged. Eraser mode shows a hollow dashed footprint rather than a pretend red ink sample. The preview is static SVG/DOM, not another canvas.

The same control behavior is used in desktop, mobile, and full-screen layouts. The range input retains keyboard interaction, and the layout uses a fixed-width readout so the rail does not shrink as the displayed number changes.

## Automated checks did not judge the spacing

Browser checks covered contrast, size feedback, brush shapes, eraser-size memory, keyboard behavior, and synchronization across layouts. After visual review found the thumb too close to the lower boundary, it was reduced from 24px to 20px and recentered. The slider's interaction area stayed unchanged.

After the adjustment, four focused desktop/phone layout checks passed, and the build produced 73 public files without environment files or server code. Michael also reviewed the interface in local free draw, then visually checked it again on live Production free draw and approved its appearance after deployment.

Each result answers a different question. The browser checks cover selected behavior and layouts. The build checks what files are published. Visual review judges the spacing and appearance. A live review confirms the specific view the reviewer opened; it is not a full audit of every page or input path.

## Try it on your own control

Pick a control whose appearance changes with user data, such as a selected color, status, or size. Ask:

- Can the preview disappear against any valid selection?
- Can contrast come from the surrounding surface without changing the user's selected value?
- Does the control keep the same behavior across layouts?
- Which questions need automated checks, and which need someone to look at the rendered result?

**Takeaway:** Good interface checks preserve meaning as well as appearance. Do not change user data just to make a preview easier to see.

[Next: Release with evidence and a useful handoff](/05-release-and-handoff/)
