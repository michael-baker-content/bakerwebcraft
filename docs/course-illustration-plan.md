# Course Illustration Plan

## Goal

Use a small set of original, purposeful illustrations to make the course's relationships and boundaries easier to understand. The visuals should explain state, environment, evidence, interface behavior, and release status. They should support the writing rather than decorate every section.

No generative imagery. The six ASCII diagrams below are now the text-first illustrations on the course pages. They can remain as finished, accessible diagrams; hand-authored SVG artwork is an optional future refinement, not a prerequisite.

## Component structure

The published MDX pages render the six figures through five focused Astro components and a shared figure frame:

| Component | Used for | Structured content |
| --- | --- | --- |
| `CourseFigure` | Shared figure frame | ID, caption, and color tone |
| `StepTrack` | Course path and release stages | Ordered labels with short details |
| `StateMatrix` | Moderation state changes | Action, drawing visibility, and report status |
| `EnvironmentMap` | Preview/Production boundaries | Environment, resource, runtime identity, and separate migration-owner note |
| `EvidenceMatrix` | Testing claims and limits | Check, supported claim, and boundary |
| `BrushControlFigure` | Brush preview anatomy | Size, selected ink, and supported layouts |

The components render semantic HTML and CSS without client-side JavaScript or image assets. Their colors come from Starlight theme variables. Original course Markdown retains the ASCII figures as portable text fallbacks; the Starlight copies use MDX component calls.

## Visual direction

- Editorial field guide: restrained, clear, and slightly tactile rather than a generic security dashboard.
- Use the site's warm paper, ink, and terracotta palette, with a coordinated dark treatment. Use Starlight theme variables where possible so figures follow the selected site theme.
- Use labels, line styles, and shape as well as color to distinguish states. Keep text readable at phone widths.
- Prefer diagrams for relationships and process. Use a sanitized interface crop only when the real interface teaches something a diagram cannot.
- Never include real secrets, tokens, private data, account identifiers, or unreviewed production settings. Use clearly fake sample values if a label is necessary.
- Give every figure a concise alt description and visible caption. Keep its key lesson in nearby text so the meaning is not trapped in the image.

## Figure plan

| ID | Placement | Teaching purpose | Production form |
| --- | --- | --- | --- |
| O1 | Course overview, after “The five lessons” | Show the course as a connected path from defining behavior through a verified handoff. | One compact route diagram with five labeled stops; one line of evidence beneath the route. |
| L1 | Lesson 1, after “The Sketchlet rule” | Make it obvious that drawing visibility and report status are independent state dimensions. | A two-axis state board, with hide, restore, and resolve arrows changing one field at a time. |
| L2 | Lesson 2, after “Make an environment map” | Show isolation between Preview and Production, and distinguish migration-owner access from runtime access. | Two environment columns with separate database, storage, and OAuth resources; a role key showing owner versus restricted runtime. |
| L3 | Lesson 3, after “Use a ladder of evidence” | Show that checks support progressively different claims and each has a boundary. | A stepped evidence ladder; each step names the check and a short “does not prove” boundary. |
| L4 | Lesson 4, after “Keep the chosen ink visible” | Explain how the brush preview stays visible without changing the selected ink, plus the shared behavior across layouts. | A small brush-control schematic with the split contrast tile, selected ink, readout, and keyboard-operable slider; optional desktop/phone/full-screen strip. |
| L5 | Lesson 5, after “Track the states separately” | Distinguish local, committed, pushed, deployed, and verified as separate release states. | A five-stage release track with one evidence label under each stage; no stage implies the next automatically. |

## ASCII placeholders

### O1 — Course path

```text
[01 Define behavior] -> [02 Isolate environments] -> [03 Match evidence]
                                                        |
                                                        v
 [05 Verify + hand off] <- [04 Review the interface]
```

### L1 — Independent state fields

```text
ACTION             DRAWING VISIBILITY       REPORT STATUS
Hide drawing       hidden                   unchanged
Restore drawing    visible                  unchanged
Resolve report     unchanged                resolved
```

### L2 — Environment and identity boundaries

```text
PREVIEW                              PRODUCTION
+--------------------------+         +--------------------------+
| Test DB  <- runtime role |         | Live DB  <- runtime role |
| Test storage            |         | Live storage             |
| Preview OAuth app        |         | Production OAuth app     |
+--------------------------+         +--------------------------+
     Migration owner (separate, deliberate access in each environment)
```

### L3 — Evidence and limits

```text
LIVE FLOW CHECK       -> this exact live path worked now; other paths unknown
PROTECTED PREVIEW     -> tested Preview behavior; Production still unknown
LOCAL + TEST SERVICES -> local integration path; deployed settings still unknown
BROWSER MOCK          -> UI action/message; live services still unknown
UNIT TEST             -> function behavior; browser/database still unknown
```

The finished art should show a ladder or nested steps, not imply that each row automatically includes the guarantees above it.

### L4 — Brush preview concept

```text
      24 px
    +-------+
    | INK   |   selected ink stays unchanged
    | light |
    | dark  |   split surface keeps the preview visible
    +-------+
        O----[ keyboard-operable size rail ]----O
```

If the layout strip is used, show the same control in three frames: `[desktop] [phone] [full screen]`.

### L5 — Release record

```text
[LOCAL] -> [COMMITTED] -> [PUSHED] -> [DEPLOYED] -> [VERIFIED]
 saved      commit hash    remote ref   deploy row    named check + limit
```

## Implementation sequence

1. **Confirm placement and wording.** Keep figures adjacent to the passage they explain; do not repeat the full lesson text inside the art.
2. **Prototype in text.** Complete; the ASCII figures remain in the source Markdown as portable equivalents and content references.
3. **Build reusable components.** Complete; the Starlight MDX pages use the components listed above. Keep each component focused on one data shape and share framing, captions, and palette behavior.
4. **Keep captions and alternatives.** Complete; each rendered figure has a visible caption, meaningful semantic structure, and a text equivalent in the source Markdown.
5. **Review both themes and narrow screens.** Check light, dark, and Auto mode; 320-375px mobile widths; zoom; keyboard focus; contrast; and reduced-motion settings. Keep labels from clipping or becoming too small.
6. **Check course accuracy.** Complete; the figures preserve the distinctions made in the lessons: drawing visibility versus report status, Preview versus Production, migration owner versus runtime login, test evidence versus its limits, and deployed versus verified.

## Acceptance checklist

- Each figure answers a specific teaching question from its lesson.
- Every example is provider-accurate to the course text and contains no real secrets or private data.
- Labels remain legible in Starlight's light and dark themes and at phone width.
- Meaning does not depend on color alone.
- Each figure has useful alt text, a caption, and a nearby text equivalent where the diagram is dense.
- Artwork is original and hand-authored; no generated image assets are introduced.
- The number of figures stays limited to the six planned items unless a clear learning need justifies another.
