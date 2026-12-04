---
title: 'Triads reference'
permalink: /triads-reference/
layout: single
published: false
toc: true
toc_label: 'Contents'
toc_icon: 'guitar'
---

<!-- TOC

    ## Triads, by string set
      ### Major {#major-ss}
      ### Minor {#minor-ss}
      ### Diminished {#diminished-ss}
      ### Augmented {#augmented-ss}
    ## Triads, by stack
      ### Major {#major-st}
      ### Minor {#minor-st}
      ### Diminished {#diminished-st}
      ### Augmented {#augmented-st}
    ## Triad neighborhoods
      ### Major {#major-nb}
      ### Minor {#minor-nb}
    ## Neighborhood chords
      ### Dom7 {#nb-dom7}
      ### Maj7 {#nb-maj7}
      ### Min7 {#nb-min7}
      ### Min(maj7) {#nb-min-maj7}
      ### Maj6 {#nb-maj6}
      ### Min6 {#nb-min6}
      ### Sus {#nb-sus}
      ### Add9 {#nb-add9}
      ### Other {#nb-other}
    ## Triad overlays
      ### Overlays on a major chord {#ov-maj}
      ### Overlays on a minor chord {#ov-min}
      ### Overlays on a dominant 7 chord {#ov-dom7}
      ### Overlay families {#ov-families}
        #### Minor triads over a major chord {#fam-maj-min}
        #### Minor triads over a minor chord {#fam-min-min}
        #### Minor triads over a dominant 7 chord {#fam-dom-min}

-->

## Triads, by string set

### Major {#major-ss}

### Minor {#minor-ss}

### Diminished {#diminished-ss}

### Augmented {#augmented-ss}

## Triads, by stack

### Major {#major-st}

### Minor {#minor-st}

### Diminished {#diminished-st}

### Augmented {#augmented-st}

## Triad neighborhoods

Each section in these tables starts from a major or minor triad and moves one
voice, one fret at a time. Because three notes cannot spell out most of these
chords in full, the Chord column names the chord the tones imply.

<!--

Notes on neck images:
  - One image per table row:
    - "Implies" value is the link.
    - Do it for all rows: complete is easier than having reasons.
    - Neck view, not grid.
  - Key: C.
  - Starting rows: can link to the regular maj/min necks.
  - File names and linking mechanism: TBD.

-->

### Major {#major-nb}

| Move        | Frets   | Root voice   | 3rd voice   | 5th voice   | Chord            |
| ---------   | -----   | ----------   | ---------   | ---------   | --------------   |
| Lower `1`   | 0       | `1`          | `3`         | `5`         | maj              |
| "           | 1       | `7`          | "           | "           | maj7             |
| "           | 2       | `b7`         | "           | "           | dom7             |
| "           | 3       | `6`          | "           | "           | maj6             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Raise `1`   | 0       | `1`          | `3`         | `5`         | maj              |
| "           | 1       | `b9`         | "           | "           | dom7b9           |
| "           | 2       | `9`          | "           | "           | add9             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Lower `3`   | 0       | `1`          | `3`         | `5`         | maj              |
| "           | 1       | "            | `b3`        | "           | min              |
| "           | 2       | "            | `2`         | "           | sus2             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Raise `3`   | 0       | `1`          | `3`         | `5`         | maj              |
| "           | 1       | "            | `4`         | "           | sus4             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Lower `5`   | 0       | `1`          | `3`         | `5`         | maj              |
| "           | 1       | "            | "           | `b5`        | maj(b5) (rare)   |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Raise `5`   | 0       | `1`          | `3`         | `5`         | maj              |
| "           | 1       | "            | "           | `#5`        | aug              |
| "           | 2       | "            | "           | `6`         | maj6             |
| "           | 3       | "            | "           | `b7`        | dom7             |
| "           | 4       | "            | "           | `7`         | maj7             |

### Minor {#minor-nb}

| Move        | Frets   | Root voice   | 3rd voice   | 5th voice   | Chord            |
| ---------   | -----   | ----------   | ---------   | ---------   | --------------   |
| Lower `1`   | 0       | `1`          | `b3`        | `5`         | min              |
| "           | 1       | `7`          | "           | "           | min(maj7)        |
| "           | 2       | `b7`         | "           | "           | min7             |
| "           | 3       | `6`          | "           | "           | min6             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Raise `1`   | 0       | `1`          | `b3`        | `5`         | min              |
| "           | 1       | `b9`         | "           | "           | min(b9) (rare)   |
| "           | 2       | `9`          | "           | "           | min(add9)        |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Lower `3`   | 0       | `1`          | `b3`        | `5`         | min              |
| "           | 1       | "            | `2`         | "           | sus2             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Raise `3`   | 0       | `1`          | `b3`        | `5`         | min              |
| "           | 1       | "            | `3`         | "           | maj              |
| "           | 2       | "            | `4`         | "           | sus4             |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Lower `5`   | 0       | `1`          | `b3`        | `5`         | min              |
| "           | 1       | "            | "           | `b5`        | dim              |
| ----------- | ------- | ------------ | ----------- | ----------- | ---------------- |
| Raise `5`   | 0       | `1`          | `b3`        | `5`         | min              |
| "           | 1       | "            | "           | `#5`        | min(b6)          |
| "           | 2       | "            | "           | `6`         | min6             |
| "           | 3       | "            | "           | `b7`        | min7             |
| "           | 4       | "            | "           | `7`         | min(maj7)        |

## Neighborhood chords

### Dom7 {#nb-dom7}

### Maj7 {#nb-maj7}

### Min7 {#nb-min7}

### Min(maj7) {#nb-min-maj7}

### Maj6 {#nb-maj6}

### Min6 {#nb-min6}

### Sus {#nb-sus}

### Add9 {#nb-add9}

### Other {#nb-other}

## Triad overlays

The tables below list every combination of a base chord (major, minor, or
dominant 7) with a triad overlay (major, minor, diminished, or augmented)
built on each of the 12 chromatic degrees: 3 x 4 x 12 = 144 rows, one table
per base chord.

The setting is a guitarist playing triads over a bass note. The bass plays the
base chord's root, and the base chord itself is carried by context (the band,
the song, what you just played), even when the triad omits its tones. In each
table, the Root column gives the triad's root relative to the base chord's
root; the Tones column gives the triad's notes the same way.

A note on spelling. Many of these tones have more than one legitimate name
(`#9` or `b3`, `#11` or `b5`, `b13` or `#5`), and usage varies across books
and traditions. The Tones column follows one policy: each tone is named as a
tension over a complete base chord, since the base chord's own tones are
assumed present. So a minor 3rd over a major or dominant chord is `#9`, not
`b3`; a raised 4th is `#11`, not `b5`; and a minor 6th is `b13`, not `#5`. Two
exceptions: over a minor chord, the minor 3rd is simply `b3`; and an augmented
triad containing the base chord's root and 3rd is spelled with `#5`, because
it replaces the 5th rather than adding to it. Tones are always named relative
to the base chord's root, so a triad's own internal spelling is not
preserved: a diminished triad on `b2`, for example, appears as `b9 3 5`. Other
sources make different choices. Altered dominants, for instance, are often
spelled with `b5` and `#5`, a reasonable convention in that context because
the altered scale has no perfect 5th.

The Notable column highlights overlays that embellish the base chord without
changing it, naming the sound each produces: the result still sounds like the
same chord, enriched, and you could sit on it or use it in passing. Here
"dominant 7" means a static dom7, such as the I, IV, or V of a blues or a funk
vamp, not a V chord on its way to resolving; altered dominants are out of
scope.

Four rules account for every verdict in the tables:

1. Allowed colors. Every overlay tone must be a base-chord tone or one of
   these:

    - Major: `9`, `#11`, `13`, `7` (`11` only as a sus, with the `3` absent).
    - Minor: `9`, `11`, `13`, `b7`, `7`.
    - Dominant: `9`, `13`, `#11`, `#9` (`11` only as a sus).

   Two principles produce most of these lists. First, avoid any tone a half
   step above a base-chord tone (`b9` over the root, `b13` over the 5th, `11`
   over the 3rd): that interval, a minor 9th when voiced up high, is the
   harshest in tonal harmony. Second, avoid tones that change the chord's
   quality (a minor 3rd over major, `b7` over major, `7` over dominant).

2. The overlay must add something. A triad identical to the base chord's own
   triad is excluded.

3. No strong implication of a chord change. Some overlays don't color the
   base chord; they replace it. Root plus `11` is just the IV chord over its
   5th (D/A over A). `7` plus `11` contains the dominant tritone of the base
   chord's own V7 (G#dim over A is a rootless E7), so it sounds like V
   waiting to resolve.

4. The 7#9 "Hendrix chord" counts as a dominant base chord in its own right,
   as in much blues and rock. It takes inside colors (`13`) but not further
   tensions (`#11`).

Three of these calls were made by ear rather than by principle: admitting `#9`
on dominant, excluding `#11` on minor (the Dorian #4 sounded too exotic), and
rule 4.

### Overlays on a major chord {#ov-maj}

| Quality    | Root   | Tones       | Notable   |
| ---------- | ------ | ----------- | --------- |
| Major      | `1`    | `1 3 5`     | .         |
| "          | `b2`   | `b9 11 b13` | .         |
| "          | `2`    | `9 #11 13`  | maj6/9#11 |
| "          | `b3`   | `#9 5 b7`   | .         |
| "          | `3`    | `3 b13 7`   | .         |
| "          | `4`    | `11 13 1`   | .         |
| "          | `b5`   | `#11 b7 b9` | .         |
| "          | `5`    | `5 7 9`     | maj9      |
| "          | `b6`   | `b13 1 #9`  | .         |
| "          | `6`    | `13 b9 3`   | .         |
| "          | `b7`   | `b7 9 11`   | .         |
| "          | `7`    | `7 #9 #11`  | .         |
| ---------- | ------ | ----------- | --------- |
| Minor      | `1`    | `1 #9 5`    | .         |
| "          | `b2`   | `b9 3 b13`  | .         |
| "          | `2`    | `9 11 13`   | 6/9sus4   |
| "          | `b3`   | `#9 #11 b7` | .         |
| "          | `3`    | `3 5 7`     | maj7      |
| "          | `4`    | `11 b13 1`  | .         |
| "          | `b5`   | `#11 13 b9` | .         |
| "          | `5`    | `5 b7 9`    | .         |
| "          | `b6`   | `b13 7 #9`  | .         |
| "          | `6`    | `13 1 3`    | maj6      |
| "          | `b7`   | `b7 b9 11`  | .         |
| "          | `7`    | `7 9 #11`   | maj9#11   |
| ---------- | ------ | ----------- | --------- |
| Diminished | `1`    | `1 #9 #11`  | .         |
| "          | `b2`   | `b9 3 5`    | .         |
| "          | `2`    | `9 11 b13`  | .         |
| "          | `b3`   | `#9 #11 13` | .         |
| "          | `3`    | `3 5 b7`    | .         |
| "          | `4`    | `11 b13 7`  | .         |
| "          | `b5`   | `#11 13 1`  | maj6#11   |
| "          | `5`    | `5 b7 b9`   | .         |
| "          | `b6`   | `b13 7 9`   | .         |
| "          | `6`    | `13 1 #9`   | .         |
| "          | `b7`   | `b7 b9 3`   | .         |
| "          | `7`    | `7 9 11`    | .         |
| ---------- | ------ | ----------- | --------- |
| Augmented  | `1`    | `1 3 #5`    | .         |
| "          | `b2`   | `b9 11 13`  | .         |
| "          | `2`    | `9 #11 b7`  | .         |
| "          | `b3`   | `#9 5 7`    | .         |
| "          | `3`    | `3 #5 1`    | .         |
| "          | `4`    | `11 13 b9`  | .         |
| "          | `b5`   | `#11 b7 9`  | .         |
| "          | `5`    | `5 7 #9`    | .         |
| "          | `b6`   | `#5 1 3`    | .         |
| "          | `6`    | `13 b9 11`  | .         |
| "          | `b7`   | `b7 9 #11`  | .         |
| "          | `7`    | `7 #9 5`    | .         |

### Overlays on a minor chord {#ov-min}

| Quality    | Root   | Tones       | Notable   |
| ---------- | ------ | ----------- | --------- |
| Major      | `1`    | `1 3 5`     | .         |
| "          | `b2`   | `b9 11 b13` | .         |
| "          | `2`    | `9 #11 13`  | .         |
| "          | `b3`   | `b3 5 b7`   | min7      |
| "          | `3`    | `3 b13 7`   | .         |
| "          | `4`    | `11 13 1`   | .         |
| "          | `b5`   | `#11 b7 b9` | .         |
| "          | `5`    | `5 7 9`     | min(maj9) |
| "          | `b6`   | `b13 1 b3`  | .         |
| "          | `6`    | `13 b9 3`   | .         |
| "          | `b7`   | `b7 9 11`   | min11     |
| "          | `7`    | `7 b3 #11`  | .         |
| ---------- | ------ | ----------- | --------- |
| Minor      | `1`    | `1 b3 5`    | .         |
| "          | `b2`   | `b9 3 b13`  | .         |
| "          | `2`    | `9 11 13`   | min6/9    |
| "          | `b3`   | `b3 #11 b7` | .         |
| "          | `3`    | `3 5 7`     | .         |
| "          | `4`    | `11 b13 1`  | .         |
| "          | `b5`   | `#11 13 b9` | .         |
| "          | `5`    | `5 b7 9`    | min9      |
| "          | `b6`   | `b13 7 b3`  | .         |
| "          | `6`    | `13 1 3`    | .         |
| "          | `b7`   | `b7 b9 11`  | .         |
| "          | `7`    | `7 9 #11`   | .         |
| ---------- | ------ | ----------- | --------- |
| Diminished | `1`    | `1 b3 #11`  | .         |
| "          | `b2`   | `b9 3 5`    | .         |
| "          | `2`    | `9 11 b13`  | .         |
| "          | `b3`   | `b3 #11 13` | .         |
| "          | `3`    | `3 5 b7`    | .         |
| "          | `4`    | `11 b13 7`  | .         |
| "          | `b5`   | `#11 13 1`  | .         |
| "          | `5`    | `5 b7 b9`   | .         |
| "          | `b6`   | `b13 7 9`   | .         |
| "          | `6`    | `13 1 b3`   | min6      |
| "          | `b7`   | `b7 b9 3`   | .         |
| "          | `7`    | `7 9 11`    | .         |
| ---------- | ------ | ----------- | --------- |
| Augmented  | `1`    | `1 3 #5`    | .         |
| "          | `b2`   | `b9 11 13`  | .         |
| "          | `2`    | `9 #11 b7`  | .         |
| "          | `b3`   | `b3 5 7`    | min(maj7) |
| "          | `3`    | `3 #5 1`    | .         |
| "          | `4`    | `11 13 b9`  | .         |
| "          | `b5`   | `#11 b7 9`  | .         |
| "          | `5`    | `5 7 b3`    | min(maj7) |
| "          | `b6`   | `#5 1 3`    | .         |
| "          | `6`    | `13 b9 11`  | .         |
| "          | `b7`   | `b7 9 #11`  | .         |
| "          | `7`    | `7 b3 5`    | min(maj7) |

### Overlays on a dominant 7 chord {#ov-dom7}

| Quality    | Root   | Tones       | Notable   |
| ---------- | ------ | ----------- | --------- |
| Major      | `1`    | `1 3 5`     | .         |
| "          | `b2`   | `b9 11 b13` | .         |
| "          | `2`    | `9 #11 13`  | dom13#11  |
| "          | `b3`   | `#9 5 b7`   | dom7#9    |
| "          | `3`    | `3 b13 7`   | .         |
| "          | `4`    | `11 13 1`   | .         |
| "          | `b5`   | `#11 b7 b9` | .         |
| "          | `5`    | `5 7 9`     | .         |
| "          | `b6`   | `b13 1 #9`  | .         |
| "          | `6`    | `13 b9 3`   | .         |
| "          | `b7`   | `b7 9 11`   | dom9sus4  |
| "          | `7`    | `7 #9 #11`  | .         |
| ---------- | ------ | ----------- | --------- |
| Minor      | `1`    | `1 #9 5`    | dom7#9    |
| "          | `b2`   | `b9 3 b13`  | .         |
| "          | `2`    | `9 11 13`   | dom13sus4 |
| "          | `b3`   | `#9 #11 b7` | .         |
| "          | `3`    | `3 5 7`     | .         |
| "          | `4`    | `11 b13 1`  | .         |
| "          | `b5`   | `#11 13 b9` | .         |
| "          | `5`    | `5 b7 9`    | dom9      |
| "          | `b6`   | `b13 7 #9`  | .         |
| "          | `6`    | `13 1 3`    | dom13     |
| "          | `b7`   | `b7 b9 11`  | .         |
| "          | `7`    | `7 9 #11`   | .         |
| ---------- | ------ | ----------- | --------- |
| Diminished | `1`    | `1 #9 #11`  | .         |
| "          | `b2`   | `b9 3 5`    | .         |
| "          | `2`    | `9 11 b13`  | .         |
| "          | `b3`   | `#9 #11 13` | .         |
| "          | `3`    | `3 5 b7`    | dom7      |
| "          | `4`    | `11 b13 7`  | .         |
| "          | `b5`   | `#11 13 1`  | dom13#11  |
| "          | `5`    | `5 b7 b9`   | .         |
| "          | `b6`   | `b13 7 9`   | .         |
| "          | `6`    | `13 1 #9`   | dom13#9   |
| "          | `b7`   | `b7 b9 3`   | .         |
| "          | `7`    | `7 9 11`    | .         |
| ---------- | ------ | ----------- | --------- |
| Augmented  | `1`    | `1 3 #5`    | .         |
| "          | `b2`   | `b9 11 13`  | .         |
| "          | `2`    | `9 #11 b7`  | dom9#11   |
| "          | `b3`   | `#9 5 7`    | .         |
| "          | `3`    | `3 #5 1`    | .         |
| "          | `4`    | `11 13 b9`  | .         |
| "          | `b5`   | `#11 b7 9`  | dom9#11   |
| "          | `5`    | `5 7 #9`    | .         |
| "          | `b6`   | `#5 1 3`    | .         |
| "          | `6`    | `13 b9 11`  | .         |
| "          | `b7`   | `b7 9 #11`  | dom9#11   |
| "          | `7`    | `7 #9 5`    | .         |

### Overlay families {#ov-families}

<!--

Notes to ourselves:
  - Families: practical groups of same-quality overlays, learned as a batch
    of nearby shapes around the base chord's root. All three are minor
    triads, by overlay root:

        Family  | Stable  | Spicy
        maj-min | 2 3 6   | 7
        min-min | (1) 2 5 | .
        dom-min | 2 5 6   | 1

    (1) = the base chord's own triad: the home shape the others slide from.
  - Each family gets all four string sets: one fretwork overlays diagram
    per set, a neck per root (maj-min 16 necks, min-min 12, dom-min 16).
  - The essay shows only dom-min on string set 1 and links here.
  - Diagram commands (key TBD; A used in prototyping):
        fretwork overlays 2 3 6 7 --sets N --svg
        fretwork overlays 1 2 5 --base min --sets N --svg
        fretwork overlays 5 6 1 2 --sets N --svg
  - Image file naming and location: TBD.

-->

#### Minor triads over a major chord {#fam-maj-min}

#### Minor triads over a minor chord {#fam-min-min}

#### Minor triads over a dominant 7 chord {#fam-dom-min}

