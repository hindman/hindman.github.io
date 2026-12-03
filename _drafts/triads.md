---
title: "Seeing the fretboard through triads"

excerpt: >

  For 40 years I usually knew no more than a few voicings per chord, clustered
  in familiar spots. Triads gave me many ways to play every chord, up and down
  the neck, and they became the way I visualize the fretboard. This essay
  provides a systematic route to them: why these shapes, how they connect
  across the neck, how they evolve into other chords, and how to start
  practicing them.

---

<!-- TOC

  # TODO
  # Essay
    ## Why triads?
    ## Triad construction
    ## Triads, by string set
    ## Triads, by stack
    ## Triads, by inversion
    ## Practice advice
    ## Triad neighborhoods
    ## Overlaying triads
    ## Musical applications
    ## The power of triads

-->

# TODO

Draft the essay.

Capture this somewhere: tmp/img-cmp/fretwork-suite.sh

Create the resource page for all of the triad diagrams.

Create the other diagrams needed in the essay.

# Essay

## Why triads?

I have played guitar for nearly 50 years, and for the first 40 if someone
asked me to play a basic chord like Am I would have reached mainly for two
options:

    [diag: standard Am voicings: open strings and at 5th]

I understood in an abstract way that there were other ways to voice the chord,
but I had no fluency with them and they did not affect how I thought about
what I was playing.

At the same time, I lacked the ability to fluidity navigate the fretboard when
trying to improvise. I had learned the common scale diagrams for the major
scale and its modes, as well as the major pentatonic, minor pentatonic, and
blues scales. Depending on a song's key, I could move around with some freedom
on limited parts of the fretboard, but there were not many comforts zones and
I could easily find myself lost.

Now things are much better. I can fluidly play an Am using nine shapes, all of
them practical, spannning across the full neck. I can do the same for any
major or minor chord. Those shapes are not just a collection of grips that one
might see in a standard chord book. To the contrary, the shapes are
foundational: they help to organize my knowledge of music theory and, even
more important, provide a lens through which I visualize the fretboard. I tend
to see most chord voicings in relation to the major and minor triads. When
learning songs I locate the melody or solo notes relative to the relevant
triads. And when improvising, the triads provide likely landing spots and
reference points.

The internet has no shortage of triad lessons, some quite good. But most begin
by handing you the shapes and telling you to memorize them. It is good advice,
as far as it goes, but this essay tries to provide a sharper rationale for the
triad shapes that everyone teaches and points toward some of the connections
you can make between triads and other chords.

## Triad construction

A triad is a three-note chord built by stacking two 3rd intervals: start on a
note (the chord root), add the note a 3rd above it (the chord's 3rd), then the
note a 3rd above that (the chord's 5th). Stacking 3rds is the basis of most
chord building in Western music, so triads are where nearly every chord
begins. If intervals, chord tones, and scale degree are unfamiliar, see Marco
Carillo's [overview][yt_carillo], an efficient music theory primer written for
guitarists.

[yt_carillo]: https://www.youtube.com/watch?v=5EfGXzz3DGc

A 3rd interval comes in two sizes: major (four frets) and minor (three frets).
Stacking two of them in every possible way yields four combinations, each
producing a different kind of triad, called its quality. Triads vary in
quality based on their 3 and 5 chord tones, which can be natural, flat (b3 and
b5), or sharp (#5).

| 3rds | Triad quality | Chord tones |
| ---- | ------------- | ----------- |
| M M  | Augmented     | 1 3 #5      |
| M m  | Major (M)     | 1 3 5       |
| m M  | Minor (m)     | 1 b3 5      |
| m m  | Diminished    | 1 b3 b5     |

This essay focuses on triads in close position (close triads, for short),
where the three notes sit — you guessed it — as close together as possible, on
adjacent strings. Close triads are easy to play, widely used, and readily
connected to one another across the neck. Finally, there are three ways to
arrange a triad's chord tones in a playable form on adjacent strings. Those
arrangements are called inversions.

| Triad tones  | Inversion         |
| ------------ | ----------------- |
| 1 3 5        | Root position     |
| 3 5 1        | First inversion   |
| 5 1 3        | Second inversion  |

## Triads, by string set

An effective way to organize your learning of the triad shapes is to begin
horizontally along the neck — in other words, learn the triad inversions along
one group of adjacent strings. There are four such string sets. I recommend
starting on the highest string set, `3-2-1`, and working down. In many musical
styles, the two upper string sets are where much of the action happens: chord
voicings that cut through, plus the melodies and solos that sit on top of
them.

| String set |
| ---------- |
| 3-2-1      |
| 4-3-2      |
| 5-4-3      |
| 6-5-4      |

We can start with a root position triad on string set `3-2-1`:

    [img: C maj triad, root position, strings 3-2-1]

Starting from any chord voicing, to find its next highest inversion is simple:
on each string, advance the chord tone to the next one up the neck. In our
current example, the `1` advances to `3` (on string 3), the `3` advances to
`5` (on string 2), and the `5` advances, in wrap-around fashion, to `1` (on
string 1). That gives us the first inversion C major triad with chord tones `3
5 1`. Applying the same procedure again produces the second inversions, `5 1
3`. Doing it again gives us `1 3 5`, a root position triad an octave above
where we started.[^1]

If we apply that inversion process to all four string sets, we can generate C
major triads across the full neck.

    [img: C maj triads, all string sets]

Since a minor triad differs from a major triad by only one note (a `b3` rather
than a natural `3`), the minor triads can be memorized as small variations of
the major triads we started with. The other two triad qualities involve
similar kinds of adjustments: the diminished triads are like the minor triads,
but with a `b5`; and augmented triads are like major triads, but with a `#5`.[^2]

The full listing of triads by string set can be found on the Triads Reference
Page:

| Quality    | Triads, by string set |
| ---------- | --------------------- |
| Major      | [LINK]                |
| Minor      | [LINK]                |
| Diminished | [LINK]                |
| Augmented  | [LINK]                |

[^1]: The inversion process also works in the other direction (down the neck)
    and with larger chords. For example, a common dom7 voicing is `1 x b7 3 5
    x` (`x` marks an unplayed string). Proceding string by string, advance
    each chord tone to get `3 x 1 5 b7 x`, the first inversion. Two more steps
    produce the second and third inversions. Also note that when looking at
    the triad inversions one might be tempted to think that inversion is a
    process of rotating chord tones across the relevant strings; and it is for
    close triads. But rotation does not describe the process for different
    types of triads (for example, spread triads) or bigger chords (as shown in
    the dom7 example). So the correct way to think about inversion is via the
    string-by-string method just described.

[^2]: The augmented triads are further simplified due to their internal
    symmetry, where all of the chord tones are exactly 4 frets from their
    neighbors. In practical terms, that translates into having to memorize
    only one shape per string set.

<!--

Figure syntax:

    {%
        include figure
        image_path="/assets/images/triad-inversions/invs.svg"
        alt="Test image"
        caption="Test image"
    %}

-->

## Triads, by stack

If string sets organize triads horizontally on the neck, stacks organize them
vertically. A stack extends a triad's chord tones across all six strings, for
example `1 3 5 1 3 5`, low string to high. Any three adjacent strings in a
stack hold a close triad, so a stack is just four of the string-set shapes,
overlapping in one region of the neck. And because a stack is a longer run of
chord tones, the same string-by-string inversion process can be used to
convert any stack into its neighbor. That is why there are three stacks: the
six-string run of chord tones can start on `1`, `3`, or `5`.

    [diag: maj triad stacks]

Although none of the stacks are easily played in full, four-string and
five-string subsets of them are, and they overlap significantly with common
chord grips you probably already know.

Beyond playability, however, is the bigger point: the entire network of triad
shapes — running horizontally on string sets and vertically in stacks —
gives you a neck-spanning grid for visualizing the fretboard and keeping
yourself oriented.

See the Triads Reference Page the full roster of triad stacks:

| Quality    | Triads, by stack |
| ---------- | ---------------- |
| Major      | [LINK]           |
| Minor      | [LINK]           |
| Diminished | [LINK]           |
| Augmented  | [LINK]           |

## Triads, by inversion

When you learn triads, memorizing the shapes tends to go reasonably fast. What
lags is knowing what is inside them: fluently grabbing a shape without
immediately knowing which of its notes is the root, or which inversion you are
playing. This diagram groups the triads by inversion (the rows) across all
string sets (the columns):

    [diag: major triads, as a grid by inversion]

In each row, notice what stays the same and what changes. The constant is the
intervals between each pair of chord tones. Pay attention to the shapes of
those intervals and you will learn to connect the memorized shapes to the
inversion name and, thus, its chord tones.

| Inversion        | Chord tones | Intervals |
| ---------------- | ----------- | --------- |
| Root position    | 1 3 5       | M3, m3    |
| First inversion  | 3 5 1       | m3, P4    |
| Second inversion | 5 1 3       | P4, M3    |

What varies within the rows are the shapes — due to the way a guitar is tuned.
The rule is simple to state: when a shape moves to a higher string set, the
chord tone that lands on the B string moves up one fret; and when moving to a
lower string set, the chord tone that lands on the G string moves down one
fret. Becoming fluent in this kind of shape shifting is not easy, but close
triads are an excellent vehicle to practice the skill.

## Practice advice

You now have three ways to organize the major triads (by string set, by stack,
and by inversion) and links to the same material for minor, diminished, and
augmented. That might look like a big pile, but it is really one small set of
shapes viewed from different angles. The practical questions are where to
start and how to proceed.

Organize the practicing into stages:

  - Major triads: string sets. Start with the highest string set and then work
    your way down through the sets.

  - Major triads: stacks. At this point the shapes will be known; now you are
    learning to connect them vertically.

  - Minor triads. Repeat those two steps for minor triads as one-note
    variations of the major shapes.

  - Diminished triads. Repeat again for diminished triads, this time as
    one-note variations of minor shapes.

  - Augmented triads. Learn them last; they are less common, and there is only
    one shape per string set.

Learn more than just the chord shapes:

  - Chord tones and inversion name. Playing the triad's notes string by string
    — fingerstyle or with a pick — is a good way to focus your mind on this
    dimension.

  - Shifts to neighbors. Practice shifting from any triad to its same-triad
    neighboring shapes, both along a string set and within a stack.

  - Note names. Do not get bogged down in these details in the beginning.
    Start with shapes, inversions, and chord tones — in other words, the
    triads as generic, moveable units. That said, practicing triads in
    specific keys, especially the common guitar keys, is a good way to build
    up note name fluency across the fretboard.

Practice routines:

  - Progression using every voicing. Start with any chord progression
    involving triad qualities you have learned. For each chord in the
    progression, play every triad voicing (either on a string set or within a
    stack) at a steady tempo you can maintain.

  - Harmonized major scale. If you know how to harmonize a major scale with
    triads (see the [Carillo][yt_carillo] video), work on playing the full
    triad scale on a string set. This can be done horizontally, along the full
    neck, but even more useful is to play a chord scale as compactly as
    possible within one position on the neck. For this type of practice, you
    can stay on one string set or use a couple of them to keep the neckwise
    motion even more confined to one position.

  - Cycle of 4ths. Start with any triad and then proceed through all triads by
    moving up a perfect 4th (for example: C, F, Bb, Eb, Ab, Db, Gb, B, E, A,
    D, G, and back to C). There are various ways to do this, but I find that
    working within a position is especially useful, because it teaches you to
    know where nearby chords reside. An interval cycle like this can be done
    with any triad quality, but start with the most common: major and minor.

  - With either of the first two practice approaches, use a bass note as a
    pedal tone, typically the root of the key you are working in. If needed,
    alter the tuning of the low E or A strings to facilitate that.

## Triad neighborhoods

Triads are useful not only as chords in their own right. They also supply a
set of reference points from which to learn many other chord types. The
method rests on a simple idea: learn a new chord relative to one you already
know.

We have applied this idea already: each minor triad is a one-note variation
of a major triad, made by lowering its `3` by one fret. But we do not have to
stop there. Lowering the `3` one more fret yields another useful chord
quality, a sus2.

    [diag: fretwork chords 1 3 5 --voice 3 b3 2 --labels maj min sus2,
    title "C major: lower the 3". One string set only; pick whichever
    reads best (default set 1).]

Any voice of a triad can be moved this way, up or down, and each move lands on
some chord quality, common or obscure. Two moves are especially useful —
lowering the `1` and raising the `5` — because they reach the `7` and `6`
chord tones and thus the most commonly played chords beyond basic major and
minor: 7-chords of various flavors and the closely related 6-chords. Starting
from a major triad, both paths pass through maj7, dom7, and maj6, giving two
ways to play each.

| Move      | Frets | Root voice | 3rd voice | 5th voice | Chord  |
| --------- | ----- | ---------- | --------- | --------- | ------ |
| Lower `1` | 0     | `1`        | `3`       | `5`       | maj    |
| "         | 1     | `7`        | "         | "         | maj7   |
| "         | 2     | `b7`       | "         | "         | dom7   |
| "         | 3     | `6`        | "         | "         | maj6   |
| --------- | ----- | ---------- | --------- | --------- | ------ |
| Raise `5` | 0     | `1`        | `3`       | `5`       | maj    |
| "         | 1     | "          | "         | `#5`      | aug    |
| "         | 2     | "          | "         | `6`       | maj6   |
| "         | 3     | "          | "         | `b7`      | dom7   |
| "         | 4     | "          | "         | `7`       | maj7   |

    [links: prominent, one line right under the table. Reference page
    diagrams for the major neighborhoods: lower the 1, raise the 5 (each a
    fretwork chords diagram, all string sets).]

Starting from a minor triad, the situation is the analogous: two ways each to
play min(maj7), min7, and min6.

| Move      | Frets | Root voice | 3rd voice | 5th voice | Chord     |
| --------- | ----- | ---------- | --------- | --------- | --------- |
| Lower `1` | 0     | `1`        | `b3`      | `5`       | min       |
| "         | 1     | `7`        | "         | "         | min(maj7) |
| "         | 2     | `b7`       | "         | "         | min7      |
| "         | 3     | `6`        | "         | "         | min6      |
| --------- | ----- | -----------| ----------| ----------| --------- |
| Raise `5` | 0     | `1`        | `b3`      | `5`       | min       |
| "         | 1     | "          | "         | `#5`      | min(b6)   |
| "         | 2     | "          | "         | `6`       | min6      |
| "         | 3     | "          | "         | `b7`      | min7      |
| "         | 4     | "          | "         | `7`       | min(maj7) |

    [links: same treatment as the major table. Reference page diagrams for
    the minor neighborhoods: lower the 1, raise the 5.]

Played in order, these paths are line clichés: one voice moving stepwise
against an otherwise static chord. You will recognize them as some of the most
familiar sounds in popular music. Songs use line clichés in various ways, more
often in part than whole: a line may cover only a few steps, skip one, or turn
back on itself. Some examples, with the motion of the moving voice:

  - "Something": major, `1 7 b7 6`.
  - "Danny Boy": major, `1 7 6`.
  - "My Funny Valentine": minor, `1 7 b7 6`.
  - James Bond theme: minor, `5 #5 6 #5`.

The triad neighborhoods discussed above are just a start. Refer to the Triads
Reference Page for the complete set: every chord tone of the major and minor
triads, moved in both directions, shown as tables and fretboard diagrams.

    [link: reference page, neighborhoods section]

Among such neighboring chords, the dominant 7th deserves special attention,
because it is common in many musical styles. Like all of the 7-chords and
6-chords above, these three-string dom7 voicings are necessarily partial: they
are either rootless (`3 5 b7`) or shell (`1 3 b7`). In many situations, the
partial chords work fine because the musical context makes the chord's
identity clear. The playability of these simple voicings — and the fact that
you can find them all over the neck — tends to outweigh their lack of
completeness.

    [diag: fretwork sets 3 5 b7, title "C7, rootless (3 5 b7), by string
    set"]

    [diag: fretwork sets 1 3 b7, title "C7, shell (1 3 b7), by string set"]

## Overlaying triads

7. More chords: overlaying triads. Here the idea is to take basic triad (maj,
   min, dim, aug) and overlay it on top of some other harmony. This
   is "upper structure triads" -- a top covered a fair bit by others --
   but extending in a more systematic approach. Two examples I like
   and use a lot: (A) over an A7 harmony, plan Em and F#m triads (ie,
   Vm and VIm over a I7); and (B) take a minor harmony and slide its
   own triad up 2 frets (ie, over Im play a IIm). There are many other
   examples. A systematic listing of the options, highlighting the
   useful ones I know about, could be interesting. TBD.

        Same-notes observations moved from the neighbor tables (over C, Am):

          - From C: 7 3 5 = Em; b7 3 5 = Edim; b9 3 5 = C#dim (rootless A7);
            1 3 6 = Am.
          - From Am: 7 b3 5 = Caug; b7 b3 5 = C; 6 b3 5 = F#dim;
            1 b3 #5 = F; 1 b3 6 = F#dim; b9 b3 5 = C7 (no 5).

## Musical applications

9. Where next. Musical applications delegated to Farran, Alon Albagli, and
   Jimmy Brewer, with a sentence or two on what each offers. Link to the
   CAGED essay later. Discuss some of the material they cover: spread
   triads is one, for example.

        Alon Albagli: https://www.youtube.com/watch?v=zPI-bp7Hkyg
        [Musical etude using triad pairs or triplets]

        Tomo : I V vi IV: G D Em C:
        https://youtu.be/8FWIjbK2TMg?t=669

        Farran

            Triad survival guide
            https://www.youtube.com/watch?v=68PWHbRGSbA
            Basics and some nice etudes and progressions to practice over.

            Triads and musical applications
            https://www.youtube.com/watch?v=lj1rskI26zk
            Embellishments, nearby tones, etc.

            Spread triads
            https://www.youtube.com/watch?v=fvvIc93f-EU
            Start with spread triad:
                - Take closed position triad.
                - Raise middle voice 1 octave.
            Then find the nearby chords by:
                - Raising 5: 5 > #5 > 6 > b7 > 7
                - Lowering 1: 6 < b7 < 7 < 1
                - Lowering 3: 2 < b3 < 3
                - Etc.

            Triads and minor blues soloing
            https://www.youtube.com/watch?v=oWEF6DPevro
            @17:00

            Low triads
            https://www.youtube.com/watch?v=NVlo2kE5Ads

            Triads and slide guitar
            https://www.youtube.com/watch?v=pnLfSVxWNIE

        Matthew Lee: Make Simple Chords Sound Better With Minor Triads

            https://www.youtube.com/watch?v=3Gnzfe0_tdc

            Very cool. Over C, consider these triads:

                Triad | Implied | Diatonic | Notes
                ----------------------------------
                Am    | C6      | Y        | .
                Em    | Cmaj7   | Y        | .
                Dm    | Csus6/9 | Y        | .
                Gm    | C9      | .        | .

            Notice also that the minor triads come in pairs two frets apart:

                Am & Gm | DH idea
                Em & Dm | .

## The power of triads

Because the technical explanation for triad construction is quite simple, and
because some readers might already know this material, it is easy to gloss
over how powerful this knowledge can be. We started with C major triads and we
have 12 voicings to memorize (or 9 unique shapes, since the two lowest string
sets are structurally identical). But those shapes are **moveable**, which
means the same shapes work for all major triads. In other words, at the cost
of memorizing a tiny amount of information, we have a way to play every major
triad across the full neck. And the shapes are easy to play. Indeed, they are
easier to play than most of the full-grip, open-position cowboy chords shoved
at beginner guitarists in most guitar education. Easy to memorize, easy to
play, versatile (all major triads, not just specific grips), and exhaustive
(covering the full neck). If you have ever used an old-school guitar chord
book, you realize how misconceived and impotent they were relative to teaching
a beginner about triads.

# Overlay universe

Working criteria. The backbone is the harmony in force: the bass plays its
root, and context carries the rest, even when the voicing omits its tones. An
overlay earns a note in the keep column if it embellishes the backbone without
changing it:

- It stays in the backbone's chord family. Major: 6, maj7, 9, Lydian #11.
  Minor: m6, m7, m9, m11, m(maj7). Dominant: a static, unaltered dom7 (blues
  I/IV/V, funk or Mixolydian vamp), with 9, 13, sus, and Lydian dominant #11;
  the #9 Hendrix chord is admitted as a special case. Functional, altered V
  chords are out of scope.

- It can be sustained, or used as a passing move (e.g., sus).

- It does not imply a chord change (IV over I is just the IV chord) or
  transform the backbone into another family (b7 over maj turns it dominant).

- Rule of thumb: overlays carrying the backbone's key tones (3; b7 for dom7)
  hold it in place; overlays carrying tones that contradict them (11 vs 3, 7
  vs b7, 3 vs b3) tend to take over.

The table lists all 144 combinations; the keep column notes only keepers.

REVIEW:

    I checked every row against the stated policy, which lists the tones
    admitted for each backbone family. All the kept rows pass. Thirteen rows
    pass on paper but aren't kept. Seven of those are explained by our stated
    rules:

    - Degenerate: 1, 61, 97, and 125 (C#dim/A7, which is just A7's own tones).
    - Chord change to IV: 6, 54, 102.

    The other six are real inconsistencies:

    1. Id 15 vs id 111. Both are the same overlay (Bm over A: 9 11 13). We
       excluded it over maj because you heard a change to ii, but kept it over
       dom7 as 13sus4. The criteria's passing-sus clause would admit 15.
       Either the b7 really makes 111 sound like a sus dominant (untested by
       ear), or one of the two verdicts should flip.

    2. Ids 36 and 84 (G#dim over A: 7 9 11). I excluded 84 as a rootless E7,
       meaning it implies V over a tonic pedal. But that's the reasoning we
       rejected for id 8: the bass isn't in the triad, so the overlay can't be
       heard as an inversion. On paper, 36 is maj9 with sus4 and 84 is m(maj9)
       with 11. Both need an ear test or a stated reason to exclude.

    3. Ids 112, 121, 124 (#9 combined with #11). I excluded 112 for "stacking
       two special cases," which isn't a stated rule. Meanwhile 130 (#9 plus
       13) and 135 (9 plus #11) are kept. Either admit all three, or state a
       rule that #9 and #11 don't combine. 121 and 124 are the more outside
       pair, the diminished-scale sound.

    Two smaller points:

    - Labels: ids 127 and 135/139/143 are dom7 rows but are labeled "Lydian."
      Id 99 says "Lydian dominant." Should the labels match?

    - A policy question, not an inconsistency: the major family admits Lydian
      #11, and the minor family admits the Dorian 13. But the minor family
      doesn't admit the Aeolian b6, which is why id 57 (F/Am = Am(b6)) is out.


| back | qual | degree | tones     | id  | keep                     |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| maj  | maj  | 1      | 1 3 5     | 1   | .                        |
| "    | "    | b2     | b9 11 #5  | 2   | .                        |
| "    | "    | 2      | 9 #11 13  | 3   | Lydian; bright, floating |
| "    | "    | b3     | #9 5 b7   | 4   | .                        |
| "    | "    | 3      | 3 #5 7    | 5   | .                        |
| "    | "    | 4      | 11 13 1   | 6   | .                        |
| "    | "    | b5     | #11 b7 b9 | 7   | .                        |
| "    | "    | 5      | 5 7 9     | 8   | maj9                     |
| "    | "    | b6     | #5 1 #9   | 9   | .                        |
| "    | "    | 6      | 13 b9 3   | 10  | .                        |
| "    | "    | b7     | b7 9 11   | 11  | .                        |
| "    | "    | 7      | 7 #9 #11  | 12  | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| maj  | min  | 1      | 1 #9 5    | 13  | .                        |
| "    | "    | b2     | b9 3 #5   | 14  | .                        |
| "    | "    | 2      | 9 11 13   | 15  | .                        |
| "    | "    | b3     | #9 #11 b7 | 16  | .                        |
| "    | "    | 3      | 3 5 7     | 17  | maj7                     |
| "    | "    | 4      | 11 #5 1   | 18  | .                        |
| "    | "    | b5     | #11 13 b9 | 19  | .                        |
| "    | "    | 5      | 5 b7 9    | 20  | .                        |
| "    | "    | b6     | #5 7 #9   | 21  | .                        |
| "    | "    | 6      | 13 1 3    | 22  | 6                        |
| "    | "    | b7     | b7 b9 11  | 23  | .                        |
| "    | "    | 7      | 7 9 #11   | 24  | maj9#11; Lydian          |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| maj  | dim  | 1      | 1 #9 #11  | 25  | .                        |
| "    | "    | b2     | b9 3 5    | 26  | .                        |
| "    | "    | 2      | 9 11 #5   | 27  | .                        |
| "    | "    | b3     | #9 #11 13 | 28  | .                        |
| "    | "    | 3      | 3 5 b7    | 29  | .                        |
| "    | "    | 4      | 11 #5 7   | 30  | .                        |
| "    | "    | b5     | #11 13 1  | 31  | Lydian                   |
| "    | "    | 5      | 5 b7 b9   | 32  | .                        |
| "    | "    | b6     | #5 7 9    | 33  | .                        |
| "    | "    | 6      | 13 1 #9   | 34  | .                        |
| "    | "    | b7     | b7 b9 3   | 35  | .                        |
| "    | "    | 7      | 7 9 11    | 36  | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| maj  | aug  | 1      | 1 3 #5    | 37  | .                        |
| "    | "    | b2     | b9 11 13  | 38  | .                        |
| "    | "    | 2      | 9 #11 b7  | 39  | .                        |
| "    | "    | b3     | #9 5 7    | 40  | .                        |
| "    | "    | 3      | 3 #5 1    | 41  | .                        |
| "    | "    | 4      | 11 13 b9  | 42  | .                        |
| "    | "    | b5     | #11 b7 9  | 43  | .                        |
| "    | "    | 5      | 5 7 #9    | 44  | .                        |
| "    | "    | b6     | #5 1 3    | 45  | .                        |
| "    | "    | 6      | 13 b9 11  | 46  | .                        |
| "    | "    | b7     | b7 9 #11  | 47  | .                        |
| "    | "    | 7      | 7 #9 5    | 48  | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| min  | maj  | 1      | 1 3 5     | 49  | .                        |
| "    | "    | b2     | b9 11 #5  | 50  | .                        |
| "    | "    | 2      | 9 #11 13  | 51  | .                        |
| "    | "    | b3     | b3 5 b7   | 52  | m7                       |
| "    | "    | 3      | 3 #5 7    | 53  | .                        |
| "    | "    | 4      | 11 13 1   | 54  | .                        |
| "    | "    | b5     | #11 b7 b9 | 55  | .                        |
| "    | "    | 5      | 5 7 9     | 56  | m(maj9); dark            |
| "    | "    | b6     | #5 1 b3   | 57  | .                        |
| "    | "    | 6      | 13 b9 3   | 58  | .                        |
| "    | "    | b7     | b7 9 11   | 59  | m11                      |
| "    | "    | 7      | 7 b3 #11  | 60  | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| min  | min  | 1      | 1 b3 5    | 61  | .                        |
| "    | "    | b2     | b9 3 #5   | 62  | .                        |
| "    | "    | 2      | 9 11 13   | 63  | m13; Dorian              |
| "    | "    | b3     | b3 #11 b7 | 64  | .                        |
| "    | "    | 3      | 3 5 7     | 65  | .                        |
| "    | "    | 4      | 11 #5 1   | 66  | .                        |
| "    | "    | b5     | #11 13 b9 | 67  | .                        |
| "    | "    | 5      | 5 b7 9    | 68  | m9                       |
| "    | "    | b6     | #5 7 b3   | 69  | .                        |
| "    | "    | 6      | 13 1 3    | 70  | .                        |
| "    | "    | b7     | b7 b9 11  | 71  | .                        |
| "    | "    | 7      | 7 9 #11   | 72  | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| min  | dim  | 1      | 1 b3 #11  | 73  | .                        |
| "    | "    | b2     | b9 3 5    | 74  | .                        |
| "    | "    | 2      | 9 11 #5   | 75  | .                        |
| "    | "    | b3     | b3 #11 13 | 76  | .                        |
| "    | "    | 3      | 3 5 b7    | 77  | .                        |
| "    | "    | 4      | 11 #5 7   | 78  | .                        |
| "    | "    | b5     | #11 13 1  | 79  | .                        |
| "    | "    | 5      | 5 b7 b9   | 80  | .                        |
| "    | "    | b6     | #5 7 9    | 81  | .                        |
| "    | "    | 6      | 13 1 b3   | 82  | m6                       |
| "    | "    | b7     | b7 b9 3   | 83  | .                        |
| "    | "    | 7      | 7 9 11    | 84  | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| min  | aug  | 1      | 1 3 #5    | 85  | .                        |
| "    | "    | b2     | b9 11 13  | 86  | .                        |
| "    | "    | 2      | 9 #11 b7  | 87  | .                        |
| "    | "    | b3     | b3 5 7    | 88  | m(maj7)                  |
| "    | "    | 3      | 3 #5 1    | 89  | .                        |
| "    | "    | 4      | 11 13 b9  | 90  | .                        |
| "    | "    | b5     | #11 b7 9  | 91  | .                        |
| "    | "    | 5      | 5 7 b3    | 92  | m(maj7)                  |
| "    | "    | b6     | #5 1 3    | 93  | .                        |
| "    | "    | 6      | 13 b9 11  | 94  | .                        |
| "    | "    | b7     | b7 9 #11  | 95  | .                        |
| "    | "    | 7      | 7 b3 5    | 96  | m(maj7)                  |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| dom7 | maj  | 1      | 1 3 5     | 97  | .                        |
| "    | "    | b2     | b9 11 #5  | 98  | .                        |
| "    | "    | 2      | 9 #11 13  | 99  | 13#11; Lydian dominant   |
| "    | "    | b3     | #9 5 b7   | 100 | 7#9; Hendrix             |
| "    | "    | 3      | 3 #5 7    | 101 | .                        |
| "    | "    | 4      | 11 13 1   | 102 | .                        |
| "    | "    | b5     | #11 b7 b9 | 103 | .                        |
| "    | "    | 5      | 5 7 9     | 104 | .                        |
| "    | "    | b6     | #5 1 #9   | 105 | .                        |
| "    | "    | 6      | 13 b9 3   | 106 | .                        |
| "    | "    | b7     | b7 9 11   | 107 | 9sus4                    |
| "    | "    | 7      | 7 #9 #11  | 108 | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| dom7 | min  | 1      | 1 #9 5    | 109 | 7#9; Hendrix             |
| "    | "    | b2     | b9 3 #5   | 110 | .                        |
| "    | "    | 2      | 9 11 13   | 111 | 13sus4                   |
| "    | "    | b3     | #9 #11 b7 | 112 | .                        |
| "    | "    | 3      | 3 5 7     | 113 | .                        |
| "    | "    | 4      | 11 #5 1   | 114 | .                        |
| "    | "    | b5     | #11 13 b9 | 115 | .                        |
| "    | "    | 5      | 5 b7 9    | 116 | 9                        |
| "    | "    | b6     | #5 7 #9   | 117 | .                        |
| "    | "    | 6      | 13 1 3    | 118 | 13                       |
| "    | "    | b7     | b7 b9 11  | 119 | .                        |
| "    | "    | 7      | 7 9 #11   | 120 | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| dom7 | dim  | 1      | 1 #9 #11  | 121 | .                        |
| "    | "    | b2     | b9 3 5    | 122 | .                        |
| "    | "    | 2      | 9 11 #5   | 123 | .                        |
| "    | "    | b3     | #9 #11 13 | 124 | .                        |
| "    | "    | 3      | 3 5 b7    | 125 | .                        |
| "    | "    | 4      | 11 #5 7   | 126 | .                        |
| "    | "    | b5     | #11 13 1  | 127 | Lydian                   |
| "    | "    | 5      | 5 b7 b9   | 128 | .                        |
| "    | "    | b6     | #5 7 9    | 129 | .                        |
| "    | "    | 6      | 13 1 #9   | 130 | Hendrix                  |
| "    | "    | b7     | b7 b9 3   | 131 | .                        |
| "    | "    | 7      | 7 9 11    | 132 | .                        |
| ---- | ---- | ------ | --------- | --- | ------------------------ |
| dom7 | aug  | 1      | 1 3 #5    | 133 | .                        |
| "    | "    | b2     | b9 11 13  | 134 | .                        |
| "    | "    | 2      | 9 #11 b7  | 135 | Lydian                   |
| "    | "    | b3     | #9 5 7    | 136 | .                        |
| "    | "    | 3      | 3 #5 1    | 137 | .                        |
| "    | "    | 4      | 11 13 b9  | 138 | .                        |
| "    | "    | b5     | #11 b7 9  | 139 | Lydian                   |
| "    | "    | 5      | 5 7 #9    | 140 | .                        |
| "    | "    | b6     | #5 1 3    | 141 | .                        |
| "    | "    | 6      | 13 b9 11  | 142 | .                        |
| "    | "    | b7     | b7 9 #11  | 143 | Lydian                   |
| "    | "    | 7      | 7 #9 5    | 144 | .                        |

