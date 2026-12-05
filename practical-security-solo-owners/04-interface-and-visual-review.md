---
title: Tell People What Actually Happened
description: Ari's attendee sees “You’re all set” while a refund is pending. Write accurate status messages and review controls for clarity and access.
sidebar:
  label: Tell people what happened
  order: 5
---

A Workshop Desk attendee cancels on a phone and sees “You're all set,” even though the refund is still pending. Ari wants to make the result easier to understand without promising that money has already been returned. Sketchlet's brush control offers a related interface challenge: improve visibility and feedback while preserving the user's chosen ink and size.

## Make action feedback match the rule

Sketchlet's moderation logic already kept drawing visibility and report status independent. The UI correction in [lesson 1](/01-model-behavior/) brought its success message in line with that behavior, including when an administrator reviewed an already-resolved report.

That is a small change with a clear purpose: say what this action changed, and do not claim that it changed another state.

## Keep the chosen ink visible

The original brush-size preview could blend into the slider area when the selected ink color was close to the background. Changing the selected ink would have changed the user's choice. Instead, Brush Slider 2.0 gave the preview a split cream-and-charcoal tile so light and dark colors had a contrasting area to sit on.

The control also uses a recessed lavender rail, a cream beveled thumb, and a fixed-width pixel readout above the rail. SVG outlines help preserve circle, square, and rough brush shapes while leaving the selected ink unchanged. Eraser mode shows a hollow dashed footprint rather than a pretend red ink sample. The preview is static SVG/DOM, not another canvas.

:::note[Sketchlet stack connection]
Sketchlet draws strokes on Canvas, but the brush-size selector is a normal HTML range input and its preview is DOM/SVG. A simplified vanilla JavaScript pattern is:

```js
sizeInput.addEventListener('input', () => {
  brushSize = sizeInput.valueAsNumber;
});
```

This is illustrative, not copied from Sketchlet's source. See MDN's [`<input type="range">` reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range).
:::

The same control behavior is used in desktop, mobile, and full-screen layouts. The range input retains keyboard interaction, and the layout uses a fixed-width readout so the rail does not shrink as the displayed number changes.

Ari's question for Workshop Desk is whether the confirmation can say the cancellation is complete when the refund is still pending. It should name the state that actually changed and state what remains pending, with the same information available to keyboard and screen-reader users. For example: “Your reservation is cancelled. Your refund is pending.”

For an accessibility review, WCAG 2.2 explains the [Keyboard criterion](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) and [Non-text Contrast criterion](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). These are useful criteria to check against the rendered control; passing a few browser checks by itself does not establish conformance.

**Figure placeholder: Brush preview anatomy.** The split surface keeps the selected ink visible without changing the choice; the control works across layouts.

```text
SAMPLE SIZE: 24 px

    +------------------+
    | CREAM | CHARCOAL |   selected ink: plum
    +------------------+   choice stays unchanged

        O====[ keyboard-operable size rail ]====O

       [ DESKTOP ]   [ PHONE ]   [ FULL SCREEN ]
```

**Third-party video placeholder:** [Open on YouTube](https://www.youtube.com/watch?v=VFEhfIhuShE). Its captions and transcript have not been verified. The lesson text is authoritative; this video is supplementary and is not a course transcript.

### Make instructional video accessible

Before publishing required video instruction, review captions against the audio. Captions should include speech, identify speakers when needed, and capture meaningful sounds; automatic captions alone can contain errors. Provide a transcript near the player that describes essential visual actions as well as speech, and keep the required instructions in page text. Label third-party media and check that reuse is permitted.

See the [W3C captions guidance](https://www.w3.org/WAI/media/av/captions/) and [transcript guidance](https://www.w3.org/WAI/media/av/transcripts/). YouTube can prefer a caption language in an embedded player, but this cannot create or verify captions ([player parameters](https://developers.google.com/youtube/player_parameters)).

## Automated checks did not judge the spacing

Browser checks covered contrast, size feedback, brush shapes, eraser-size memory, keyboard behavior, and synchronization across layouts. After visual review found the thumb too close to the lower boundary, it was reduced from 24px to 20px and recentered. The slider's interaction area stayed unchanged.

After the adjustment, four focused desktop/phone layout checks passed, and the build produced 73 public files without environment files or server code. Michael also reviewed the interface in local free draw, then visually checked it again on live Production free draw and approved its appearance after deployment.

Each result answers a different question. The browser checks cover selected behavior and layouts. The build checks what files are published. Visual review judges the spacing and appearance. A live review confirms the specific view the reviewer opened; it is not a full audit of every page or input path.

:::tip[Another example]
In a membership directory, hiding a profile should not tell the member that their account was deleted.
:::

## Try it on your own control

<details>
<summary>Self-check: accurate status wording</summary>

**Question:** The reservation is cancelled, but the refund is pending. What message is accurate?

**Suggested answer:** “Your reservation is cancelled. Your refund is pending.” It confirms the completed action without claiming the payment is complete.
</details>

Pick a control whose appearance changes with user data, such as a selected color, status, or size. Ask:

- Can the preview disappear against any valid selection?
- Can contrast come from the surrounding surface without changing the user's selected value?
- Does the control keep the same behavior across layouts?
- Which questions need automated checks, and which need someone to look at the rendered result?

**Takeaway:** Good interface checks preserve meaning as well as appearance. Do not change user data just to make a preview easier to see.

