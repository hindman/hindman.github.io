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
      ### On a major chord {#ov-maj}
      ### On a minor chord {#ov-min}
      ### On a dom7 chord {#ov-dom7}
    ## Minor triad overlay families {#ov-families}
      ### Over a major chord {#fam-maj-min}
      ### Over a minor chord {#fam-min-min}
      ### Over a dom7 chord {#fam-dom-min}

-->

This page is a companion to the essay [Seeing the fretboard through
triads][seeing_triads_post], which explains how these shapes fit together and
how to practice them.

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

{%
    include figure
    image_path="/assets/images/triads/stacks-maj.svg"
    alt="Major triads, by stack (key C)"
%}

### Minor {#minor-st}

{%
    include figure
    image_path="/assets/images/triads/stacks-min.svg"
    alt="Minor triads, by stack (key C)"
%}

### Diminished {#diminished-st}

{%
    include figure
    image_path="/assets/images/triads/stacks-dim.svg"
    alt="Diminished triads, by stack (key C)"
%}

### Augmented {#augmented-st}

{%
    include figure
    image_path="/assets/images/triads/stacks-aug.svg"
    alt="Augmented triads, by stack (key C)"
%}

## Triads, by inversion

### Major {#major-inv}

{%
    include figure
    image_path="/assets/images/triads/invs-maj.svg"
    alt="Major triads, by inversion (key C)"
%}

### Minor {#minor-inv}

{%
    include figure
    image_path="/assets/images/triads/invs-min.svg"
    alt="Minor triads, by inversion (key C)"
%}

### Diminished {#diminished-inv}

{%
    include figure
    image_path="/assets/images/triads/invs-dim.svg"
    alt="Diminished triads, by inversion (key C)"
%}

### Augmented {#augmented-inv}

{%
    include figure
    image_path="/assets/images/triads/invs-aug.svg"
    alt="Augmented triads, by inversion (key C)"
%}

## Triad neighborhoods

Each table maps the neighborhood of one triad, major or minor. Each section
of a table moves one voice of that triad, in the direction named in the Move
column. The first row in every section is a regular major or minor triad;
each later row moves that voice one more fret, as counted in the Frets
column, while the other voices stay put (shown by ditto marks). Because
three notes cannot spell out most of these chords in full, the Chord column
names the chord the tones imply. Each chord name links to neck diagrams of
that three-note voicing, showing its inversions on every string set. Where
the linked section has more than one diagram (rootless and shell dom7, for
example), match the chord tones in the diagram title to the row.

### Major {#major-nb}

| Move        | Frets   | Root voice   | 3rd voice   | 5th voice   | Chord                       |
| ---------   | -----   | ----------   | ---------   | ---------   | -------------------------   |
| Lower `1`   | 0       | `1`          | `3`         | `5`         | [maj](#major-ss)            |
| "           | 1       | `7`          | "           | "           | [maj7](#nb-maj7)            |
| "           | 2       | `b7`         | "           | "           | [dom7](#nb-dom7)            |
| "           | 3       | `6`          | "           | "           | [maj6](#nb-maj6)            |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Raise `1`   | 0       | `1`          | `3`         | `5`         | [maj](#major-ss)            |
| "           | 1       | `b9`         | "           | "           | [dom7b9](#nb-other)         |
| "           | 2       | `9`          | "           | "           | [add9](#nb-add9)            |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Lower `3`   | 0       | `1`          | `3`         | `5`         | [maj](#major-ss)            |
| "           | 1       | "            | `b3`        | "           | [min](#minor-ss)            |
| "           | 2       | "            | `2`         | "           | [sus2](#nb-sus)             |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Raise `3`   | 0       | `1`          | `3`         | `5`         | [maj](#major-ss)            |
| "           | 1       | "            | `4`         | "           | [sus4](#nb-sus)             |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Lower `5`   | 0       | `1`          | `3`         | `5`         | [maj](#major-ss)            |
| "           | 1       | "            | "           | `b5`        | [maj(b5)](#nb-other) (rare) |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Raise `5`   | 0       | `1`          | `3`         | `5`         | [maj](#major-ss)            |
| "           | 1       | "            | "           | `#5`        | [aug](#augmented-ss)        |
| "           | 2       | "            | "           | `6`         | [maj6](#nb-maj6)            |
| "           | 3       | "            | "           | `b7`        | [dom7](#nb-dom7)            |
| "           | 4       | "            | "           | `7`         | [maj7](#nb-maj7)            |

### Minor {#minor-nb}

| Move        | Frets   | Root voice   | 3rd voice   | 5th voice   | Chord                       |
| ---------   | -----   | ----------   | ---------   | ---------   | -------------------------   |
| Lower `1`   | 0       | `1`          | `b3`        | `5`         | [min](#minor-ss)            |
| "           | 1       | `7`          | "           | "           | [min(maj7)](#nb-min-maj7)   |
| "           | 2       | `b7`         | "           | "           | [min7](#nb-min7)            |
| "           | 3       | `6`          | "           | "           | [min6](#nb-min6)            |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Raise `1`   | 0       | `1`          | `b3`        | `5`         | [min](#minor-ss)            |
| "           | 1       | `b9`         | "           | "           | [min(b9)](#nb-other) (rare) |
| "           | 2       | `9`          | "           | "           | [min(add9)](#nb-add9)       |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Lower `3`   | 0       | `1`          | `b3`        | `5`         | [min](#minor-ss)            |
| "           | 1       | "            | `2`         | "           | [sus2](#nb-sus)             |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Raise `3`   | 0       | `1`          | `b3`        | `5`         | [min](#minor-ss)            |
| "           | 1       | "            | `3`         | "           | [maj](#major-ss)            |
| "           | 2       | "            | `4`         | "           | [sus4](#nb-sus)             |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Lower `5`   | 0       | `1`          | `b3`        | `5`         | [min](#minor-ss)            |
| "           | 1       | "            | "           | `b5`        | [dim](#diminished-ss)       |
| ----------- | ------- | ------------ | ----------- | ----------- | --------------------------- |
| Raise `5`   | 0       | `1`          | `b3`        | `5`         | [min](#minor-ss)            |
| "           | 1       | "            | "           | `#5`        | [min(b6)](#nb-other)        |
| "           | 2       | "            | "           | `6`         | [min6](#nb-min6)            |
| "           | 3       | "            | "           | `b7`        | [min7](#nb-min7)            |
| "           | 4       | "            | "           | `7`         | [min(maj7)](#nb-min-maj7)   |

## Neighborhood chords

### Dom7 {#nb-dom7}

{%
    include figure
    image_path="/assets/images/triads/nb-dom7-rootless.svg"
    alt="Dom7 rootless chords, by string set (key C, 3 5 b7)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-dom7-shell.svg"
    alt="Dom7 shell chords, by string set (key C, 1 3 b7)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-dom7-power.svg"
    alt="Dom7 power chords, by string set (key C, 1 5 b7)"
%}

### Maj7 {#nb-maj7}

{%
    include figure
    image_path="/assets/images/triads/nb-maj7-rootless.svg"
    alt="Maj7 rootless chords, by string set (key C, 3 5 7)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-maj7-shell.svg"
    alt="Maj7 shell chords, by string set (key C, 1 3 7)"
%}

### Min7 {#nb-min7}

{%
    include figure
    image_path="/assets/images/triads/nb-min7-rootless.svg"
    alt="Min7 rootless chords, by string set (key C, b3 5 b7)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-min7-shell.svg"
    alt="Min7 shell chords, by string set (key C, 1 b3 b7)"
%}

### Min(maj7) {#nb-min-maj7}

{%
    include figure
    image_path="/assets/images/triads/nb-minmaj7-rootless.svg"
    alt="Min(maj7) rootless chords, by string set (key C, b3 5 7)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-minmaj7-shell.svg"
    alt="Min(maj7) shell chords, by string set (key C, 1 b3 7)"
%}

### Maj6 {#nb-maj6}

{%
    include figure
    image_path="/assets/images/triads/nb-maj6-rootless.svg"
    alt="Maj6 rootless chords, by string set (key C, 3 5 6)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-maj6-shell.svg"
    alt="Maj6 shell chords, by string set (key C, 1 3 6)"
%}

### Min6 {#nb-min6}

{%
    include figure
    image_path="/assets/images/triads/nb-min6-rootless.svg"
    alt="Min6 rootless chords, by string set (key C, b3 5 6)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-min6-shell.svg"
    alt="Min6 shell chords, by string set (key C, 1 b3 6)"
%}

### Sus {#nb-sus}

{%
    include figure
    image_path="/assets/images/triads/nb-sus2.svg"
    alt="Sus2 chords, by string set (key C, 1 2 5)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-sus4.svg"
    alt="Sus4 chords, by string set (key C, 1 4 5)"
%}

### Add9 {#nb-add9}

{%
    include figure
    image_path="/assets/images/triads/nb-add9.svg"
    alt="Add9 chords, by string set (key C, 3 5 9)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-minadd9.svg"
    alt="Min(add9) chords, by string set (key C, b3 5 9)"
%}

### Other {#nb-other}

{%
    include figure
    image_path="/assets/images/triads/nb-dom7b9.svg"
    alt="Dom7b9 chords, by string set (key C, 3 5 b9)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-majb5.svg"
    alt="Maj(b5) chords, by string set (key C, 1 3 b5)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-minb9.svg"
    alt="Min(b9) chords, by string set (key C, b3 5 b9)"
%}

{%
    include figure
    image_path="/assets/images/triads/nb-minb6.svg"
    alt="Min(b6) chords, by string set (key C, 1 b3 #5)"
%}

## Triad overlays

Triad overlays, introduced in the [triads essay][seeing_triads_post], are
ordinary triads played against an underlying chord, so that their notes are
heard relative to that harmony. "Triad overlay" is my term, but the idea is
closely related to [upper-structure triads][wiki_ust] in jazz harmony.

The three tables below list every triad overlay. Each table covers one
underlying chord (major, minor, or dom7) and has four sections, one per
overlay triad quality. Each section has twelve rows, one for each chromatic
root the triad can be built on. The columns:

  - Triad on: the scale degree, relative to the underlying chord, where the
    overlay triad is rooted.

  - Tones: the triad's notes, as chord tones of the underlying chord.

  - Chord: the chord the overlay implies, if any.

The Chord entries reflect judgment calls. A row gets no entry if its overlay
clashes with the underlying chord, changes its quality, or strongly suggests a
different chord altogether. The dom7 table includes `#9` and `#11`
colors, but altered dominant sounds built on `b9` or `b13` are out of scope.

### On a major chord {#ov-maj}

| Quality    | Triad on | Tones       | Chord     |
| ---------- | -------- | ----------- | --------- |
| Major      | `1`      | `1 3 5`     | .         |
| "          | `b2`     | `b9 11 b13` | .         |
| "          | `2`      | `9 #11 13`  | maj6/9#11 |
| "          | `b3`     | `#9 5 b7`   | .         |
| "          | `3`      | `3 b13 7`   | .         |
| "          | `4`      | `11 13 1`   | .         |
| "          | `b5`     | `#11 b7 b9` | .         |
| "          | `5`      | `5 7 9`     | maj9      |
| "          | `b6`     | `b13 1 #9`  | .         |
| "          | `6`      | `13 b9 3`   | .         |
| "          | `b7`     | `b7 9 11`   | .         |
| "          | `7`      | `7 #9 #11`  | .         |
| ---------- | -------- | ----------- | --------- |
| Minor      | `1`      | `1 #9 5`    | .         |
| "          | `b2`     | `b9 3 b13`  | .         |
| "          | `2`      | `9 11 13`   | 6/9sus4   |
| "          | `b3`     | `#9 #11 b7` | .         |
| "          | `3`      | `3 5 7`     | maj7      |
| "          | `4`      | `11 b13 1`  | .         |
| "          | `b5`     | `#11 13 b9` | .         |
| "          | `5`      | `5 b7 9`    | .         |
| "          | `b6`     | `b13 7 #9`  | .         |
| "          | `6`      | `13 1 3`    | maj6      |
| "          | `b7`     | `b7 b9 11`  | .         |
| "          | `7`      | `7 9 #11`   | maj9#11   |
| ---------- | -------- | ----------- | --------- |
| Diminished | `1`      | `1 #9 #11`  | .         |
| "          | `b2`     | `b9 3 5`    | .         |
| "          | `2`      | `9 11 b13`  | .         |
| "          | `b3`     | `#9 #11 13` | .         |
| "          | `3`      | `3 5 b7`    | .         |
| "          | `4`      | `11 b13 7`  | .         |
| "          | `b5`     | `#11 13 1`  | maj6#11   |
| "          | `5`      | `5 b7 b9`   | .         |
| "          | `b6`     | `b13 7 9`   | .         |
| "          | `6`      | `13 1 #9`   | .         |
| "          | `b7`     | `b7 b9 3`   | .         |
| "          | `7`      | `7 9 11`    | .         |
| ---------- | -------- | ----------- | --------- |
| Augmented  | `1`      | `1 3 #5`    | .         |
| "          | `b2`     | `b9 11 13`  | .         |
| "          | `2`      | `9 #11 b7`  | .         |
| "          | `b3`     | `#9 5 7`    | .         |
| "          | `3`      | `3 #5 1`    | .         |
| "          | `4`      | `11 13 b9`  | .         |
| "          | `b5`     | `#11 b7 9`  | .         |
| "          | `5`      | `5 7 #9`    | .         |
| "          | `b6`     | `#5 1 3`    | .         |
| "          | `6`      | `13 b9 11`  | .         |
| "          | `b7`     | `b7 9 #11`  | .         |
| "          | `7`      | `7 #9 5`    | .         |

### On a minor chord {#ov-min}

| Quality    | Triad on | Tones       | Chord     |
| ---------- | -------- | ----------- | --------- |
| Major      | `1`      | `1 3 5`     | .         |
| "          | `b2`     | `b9 11 b13` | .         |
| "          | `2`      | `9 #11 13`  | .         |
| "          | `b3`     | `b3 5 b7`   | min7      |
| "          | `3`      | `3 b13 7`   | .         |
| "          | `4`      | `11 13 1`   | .         |
| "          | `b5`     | `#11 b7 b9` | .         |
| "          | `5`      | `5 7 9`     | min(maj9) |
| "          | `b6`     | `b13 1 b3`  | .         |
| "          | `6`      | `13 b9 3`   | .         |
| "          | `b7`     | `b7 9 11`   | min11     |
| "          | `7`      | `7 b3 #11`  | .         |
| ---------- | -------- | ----------- | --------- |
| Minor      | `1`      | `1 b3 5`    | .         |
| "          | `b2`     | `b9 3 b13`  | .         |
| "          | `2`      | `9 11 13`   | min6/9    |
| "          | `b3`     | `b3 #11 b7` | .         |
| "          | `3`      | `3 5 7`     | .         |
| "          | `4`      | `11 b13 1`  | .         |
| "          | `b5`     | `#11 13 b9` | .         |
| "          | `5`      | `5 b7 9`    | min9      |
| "          | `b6`     | `b13 7 b3`  | .         |
| "          | `6`      | `13 1 3`    | .         |
| "          | `b7`     | `b7 b9 11`  | .         |
| "          | `7`      | `7 9 #11`   | .         |
| ---------- | -------- | ----------- | --------- |
| Diminished | `1`      | `1 b3 #11`  | .         |
| "          | `b2`     | `b9 3 5`    | .         |
| "          | `2`      | `9 11 b13`  | .         |
| "          | `b3`     | `b3 #11 13` | .         |
| "          | `3`      | `3 5 b7`    | .         |
| "          | `4`      | `11 b13 7`  | .         |
| "          | `b5`     | `#11 13 1`  | .         |
| "          | `5`      | `5 b7 b9`   | .         |
| "          | `b6`     | `b13 7 9`   | .         |
| "          | `6`      | `13 1 b3`   | min6      |
| "          | `b7`     | `b7 b9 3`   | .         |
| "          | `7`      | `7 9 11`    | .         |
| ---------- | -------- | ----------- | --------- |
| Augmented  | `1`      | `1 3 #5`    | .         |
| "          | `b2`     | `b9 11 13`  | .         |
| "          | `2`      | `9 #11 b7`  | .         |
| "          | `b3`     | `b3 5 7`    | min(maj7) |
| "          | `3`      | `3 #5 1`    | .         |
| "          | `4`      | `11 13 b9`  | .         |
| "          | `b5`     | `#11 b7 9`  | .         |
| "          | `5`      | `5 7 b3`    | min(maj7) |
| "          | `b6`     | `#5 1 3`    | .         |
| "          | `6`      | `13 b9 11`  | .         |
| "          | `b7`     | `b7 9 #11`  | .         |
| "          | `7`      | `7 b3 5`    | min(maj7) |

### On a dom7 chord {#ov-dom7}

| Quality    | Triad on | Tones       | Chord     |
| ---------- | -------- | ----------- | --------- |
| Major      | `1`      | `1 3 5`     | .         |
| "          | `b2`     | `b9 11 b13` | .         |
| "          | `2`      | `9 #11 13`  | dom13#11  |
| "          | `b3`     | `#9 5 b7`   | dom7#9    |
| "          | `3`      | `3 b13 7`   | .         |
| "          | `4`      | `11 13 1`   | .         |
| "          | `b5`     | `#11 b7 b9` | .         |
| "          | `5`      | `5 7 9`     | .         |
| "          | `b6`     | `b13 1 #9`  | .         |
| "          | `6`      | `13 b9 3`   | .         |
| "          | `b7`     | `b7 9 11`   | dom9sus4  |
| "          | `7`      | `7 #9 #11`  | .         |
| ---------- | -------- | ----------- | --------- |
| Minor      | `1`      | `1 #9 5`    | dom7#9    |
| "          | `b2`     | `b9 3 b13`  | .         |
| "          | `2`      | `9 11 13`   | dom13sus4 |
| "          | `b3`     | `#9 #11 b7` | .         |
| "          | `3`      | `3 5 7`     | .         |
| "          | `4`      | `11 b13 1`  | .         |
| "          | `b5`     | `#11 13 b9` | .         |
| "          | `5`      | `5 b7 9`    | dom9      |
| "          | `b6`     | `b13 7 #9`  | .         |
| "          | `6`      | `13 1 3`    | dom13     |
| "          | `b7`     | `b7 b9 11`  | .         |
| "          | `7`      | `7 9 #11`   | .         |
| ---------- | -------- | ----------- | --------- |
| Diminished | `1`      | `1 #9 #11`  | .         |
| "          | `b2`     | `b9 3 5`    | .         |
| "          | `2`      | `9 11 b13`  | .         |
| "          | `b3`     | `#9 #11 13` | .         |
| "          | `3`      | `3 5 b7`    | dom7      |
| "          | `4`      | `11 b13 7`  | .         |
| "          | `b5`     | `#11 13 1`  | dom13#11  |
| "          | `5`      | `5 b7 b9`   | .         |
| "          | `b6`     | `b13 7 9`   | .         |
| "          | `6`      | `13 1 #9`   | dom13#9   |
| "          | `b7`     | `b7 b9 3`   | .         |
| "          | `7`      | `7 9 11`    | .         |
| ---------- | -------- | ----------- | --------- |
| Augmented  | `1`      | `1 3 #5`    | .         |
| "          | `b2`     | `b9 11 13`  | .         |
| "          | `2`      | `9 #11 b7`  | dom9#11   |
| "          | `b3`     | `#9 5 7`    | .         |
| "          | `3`      | `3 #5 1`    | .         |
| "          | `4`      | `11 13 b9`  | .         |
| "          | `b5`     | `#11 b7 9`  | dom9#11   |
| "          | `5`      | `5 7 #9`    | .         |
| "          | `b6`     | `#5 1 3`    | .         |
| "          | `6`      | `13 b9 11`  | .         |
| "          | `b7`     | `b7 9 #11`  | dom9#11   |
| "          | `7`      | `7 #9 5`    | .         |

## Minor triad overlay families {#ov-families}

An overlay family is a group of triad overlays of one quality that all work
over the same underlying chord. "Overlay family" is my own term.

This section covers three families, all of minor triads: over a major, a
minor, and a dom7 chord. They are a selection — the families I have found most
useful, especially the one over dom7.

Because a family's members share one triad quality, a family can be learned as
a batch. And because several members sit two frets apart, they are practical
to combine in playing: moving back and forth between a pair, or stepping
chromatically from one to the other.

The table has one section per family, and each row is one member of that
family. The columns:

  - Underlying chord: the family's underlying chord, linked to its diagrams.

  - Triad on: the scale degree, relative to the underlying chord, where the
    minor overlay triad is rooted.

  - Chord: the chord the overlay implies.

The diagrams follow the table's structure. Each diagram covers one family on
one string set, with one neck per row of that family's section. A neck shows
its overlay triad's inversions, labeled using chord tones of the underlying
chord rather than of the triad. Small rings mark the underlying chord's root
on strings outside the string set, as a reference point. Each family has four
diagrams, one per string set.

| Underlying chord           | Triad on | Chord     |
| -------------------------- | -------- | --------- |
| [Major](#fam-maj-min)      | `2`      | 6/9sus4   |
| "                          | `3`      | maj7      |
| "                          | `6`      | maj6      |
| "                          | `7`      | maj9#11   |
| -------------------------- | -------- | --------- |
| [Minor](#fam-min-min)      | `1`      | min       |
| "                          | `2`      | min6/9    |
| "                          | `5`      | min9      |
| -------------------------- | -------- | --------- |
| [Dom7](#fam-dom-min)       | `5`      | dom9      |
| "                          | `6`      | dom13     |
| "                          | `1`      | dom7#9    |
| "                          | `2`      | dom13sus4 |

### Over a major chord {#fam-maj-min}

{%
    include figure
    image_path="/assets/images/triads/ovf-maj-min-set1.svg"
    alt="Minor triads over a major chord (key C, string set 1)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-maj-min-set2.svg"
    alt="Minor triads over a major chord (key C, string set 2)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-maj-min-set3.svg"
    alt="Minor triads over a major chord (key C, string set 3)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-maj-min-set4.svg"
    alt="Minor triads over a major chord (key C, string set 4)"
%}

### Over a minor chord {#fam-min-min}

{%
    include figure
    image_path="/assets/images/triads/ovf-min-min-set1.svg"
    alt="Minor triads over a minor chord (key C, string set 1)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-min-min-set2.svg"
    alt="Minor triads over a minor chord (key C, string set 2)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-min-min-set3.svg"
    alt="Minor triads over a minor chord (key C, string set 3)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-min-min-set4.svg"
    alt="Minor triads over a minor chord (key C, string set 4)"
%}

### Over a dom7 chord {#fam-dom-min}

{%
    include figure
    image_path="/assets/images/triads/ovf-dom-min-set1.svg"
    alt="Minor triads over a dom7 chord (key C, string set 1)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-dom-min-set2.svg"
    alt="Minor triads over a dom7 chord (key C, string set 2)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-dom-min-set3.svg"
    alt="Minor triads over a dom7 chord (key C, string set 3)"
%}

{%
    include figure
    image_path="/assets/images/triads/ovf-dom-min-set4.svg"
    alt="Minor triads over a dom7 chord (key C, string set 4)"
%}

--------

[wiki_ust]: https://en.wikipedia.org/wiki/Upper_structure
[seeing_triads_post]: /seeing-triads/

