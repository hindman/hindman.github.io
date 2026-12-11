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
    ## Triads, by inversion
      ### Major {#major-inv}
      ### Minor {#minor-inv}
      ### Diminished {#diminished-inv}
      ### Augmented {#augmented-inv}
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
      ### Overlays on a dom7 chord {#ov-dom7}
    ## Minor triad overlay families {#ov-families}
      ### Over a major chord {#fam-maj-min}
      ### Over a minor chord {#fam-min-min}
      ### Over a dom7 chord {#fam-dom-min}
    ## DIAGRAM METADATA

-->

## Triads, by string set

### Major {#major-ss}

{%
    include figure
    image_path="/assets/images/triads/sets-maj.svg"
    alt="Major triads, by string set (key C)"
%}

### Minor {#minor-ss}

{%
    include figure
    image_path="/assets/images/triads/sets-min.svg"
    alt="Minor triads, by string set (key C)"
%}

### Diminished {#diminished-ss}

{%
    include figure
    image_path="/assets/images/triads/sets-dim.svg"
    alt="Diminished triads, by string set (key C)"
%}

### Augmented {#augmented-ss}

{%
    include figure
    image_path="/assets/images/triads/sets-aug.svg"
    alt="Augmented triads, by string set (key C)"
%}

## Triads, by stack

### Major {#major-st}

### Minor {#minor-st}

### Diminished {#diminished-st}

### Augmented {#augmented-st}

## Triads, by inversion

### Major {#major-inv}

### Minor {#minor-inv}

### Diminished {#diminished-inv}

### Augmented {#augmented-inv}

## Triad neighborhoods

Each section in these tables starts from a major or minor triad and moves one
voice, one fret at a time. Because three notes cannot spell out most of these
chords in full, the Chord column names the chord the tones imply.

<!--

Notes on neck diagrams:
  - One `fretwork-sets` diagram per table row:
    - "Chord" cell values have the links.
    - Do it for all rows: complete is easier than having reasons.
    - The diagrams go in the next section: "## Neighborhood chords".
  - Key of C (like the other diagrams).
  - Starting rows: can link to the regular fretwork-sets maj/min diagrams.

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

The triads essay [add link] introduces overlays: ordinary triads played
against an underlying chord, so that their notes are heard relative to that
harmony.[add footnote: "triad overlay" is our term, but it's related to more
specific things like upper-structure triads, etc] An Em triad within an A7
harmonic context, for example, supplies chord tones `5`, `b7`, and `9`,
implying an A9 sound. The underlying chord can be established by a bass note
beneath the triad, by the band, or simply by the listener's memory of the
chord from a moment before.

The three tables below list every triad overlay. Each table covers one
underlying chord (major, minor, or dom7). Each table has four sections,
one for each type of overlay triad (major, minor, diminished, augmented). And
every section has twelve rows, one for each of the chromatic scale degrees the
triad can be built on. The rows have the following values:

- Root: the overlay triad's root (relative to the underlying chord's root).
- Tones: the triad's notes (also relative).
- Sound: the chord implied by the overlay (or blank).

The Sound entries reflect judgment calls. A row gets no entry if its overlay
clashes with the underlying chord, changes its quality, or strongly suggests a
different chord altogether. The dom7 table includes `#9` and `#11`
colors, but altered dominant sounds built on `b9` or `b13` are out of scope.

### Overlays on a major chord {#ov-maj}

| Quality    | Root   | Tones       | Sound     |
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

| Quality    | Root   | Tones       | Sound     |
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

### Overlays on a dom7 chord {#ov-dom7}

| Quality    | Root   | Tones       | Sound     |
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

## Minor triad overlay families {#ov-families}

An overlay family is a group of triads of one quality that all work over the
same underlying chord. Several members sit just two frets apart, so a family
is easy to learn as a batch and to move between in playing. The three
families here are all minor triads, over a major, minor, or dom7
chord. In the table, Triad on gives each overlay's root relative to the
underlying chord's root, and Sound names the chord the overlay implies.

Each family has four diagrams, one per string set, all in the key of C. Each
neck shows one triad's inversions, labeled as chord tones of the underlying
chord. Small rings mark that chord's root.

| Underlying chord           | Triad on | Sound     |
| -------------------------- | -------- | --------- |
| [Major](#fam-maj-min)      | `2`      | 6/9sus4   |
| "                          | `3`      | maj7      |
| "                          | `6`      | maj6      |
| "                          | `7`      | maj9#11   |
| [Minor](#fam-min-min)      | `1`      | min       |
| "                          | `2`      | min6/9    |
| "                          | `5`      | min9      |
| [Dom7](#fam-dom-min)       | `5`      | dom9      |
| "                          | `6`      | dom13     |
| "                          | `1`      | dom7#9    |
| "                          | `2`      | dom13sus4 |

### Over a major chord {#fam-maj-min}

### Over a minor chord {#fam-min-min}

### Over a dom7 chord {#fam-dom-min}

