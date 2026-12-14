---
title: "Seeing the fretboard through triads"

excerpt: >

  Like many intermediate guitarists, I used to get by on a few voicings per
  chord, clustered in familiar spots. Triads gave me many ways to play every
  major and minor chord, up and down the neck, and they became the way I
  visualize the fretboard. This essay provides a systematic route to them:
  where the shapes come from, how they form a grid across the neck, how they
  lead to other chords, and how to practice them. A companion reference page
  has a large set of diagrams.

---

<!-- TOC

  # TODO
  # Essay
    ## Why triads?
    ## Triad construction
    ## Triads, by string set
    ## Triads, by stack
    ## Triads, by inversion
    ## Triad neighborhoods
    ## Triad overlays
    ## Practice advice
    ## Low cost, big payoff

Intro is titled "Why triads?" but holds no argument for triads.
  - Location: "## Why triads?"
  - Level: high.
  - Detail: The section is personal backstory plus a roadmap. The actual case
    for triads (low cost, big payoff) comes in the final section. A reader
    expecting reasons gets a memoir, and the essay's best argument sits at the
    end without being previewed.
  - Fix: Do one of the following.
    - Rename the heading to match what the section does (e.g., "Where I
      started"), or drop it.
    - Or keep the heading and add one sentence before the roadmap paragraph
      that previews the payoff:

        The cost is modest: for major and minor chords, eighteen shapes that
        fit on a single page. The payoff is a framework for the whole neck.

The improvisation problem from the intro barely comes back.
  - Location: "I lacked the ability to fluidly navigate the fretboard when
    trying to improvise"; payoff at "Melody and solo notes have locations
    relative to the chord of the moment."
  - Level: high.
  - Detail: The intro sets up two problems: few voicings, and getting lost
    when improvising with scale patterns. The body handles the first
    thoroughly. The second shows up only as a few lines in the closing
    paragraph, which states the claim without showing it. The essay's title
    ("Seeing the fretboard") rests on that second problem.
  - Fix: At a minimum, make the callback in the closing paragraph explicit.
    Insert after "chord of the moment.":

        The scale patterns that once left me lost now hang on that grid, with
        the chord tones as landmarks.

  - Alternative: Add a short concrete illustration earlier, in the stacks section where the grid claim first appears. For example, show a scale position with the triad tones highlighted.

"Neighborhood" is never defined.
  - Location: "## Triad neighborhoods"; first use in body: "The triad
    neighborhoods discussed above are just a start."
  - Level: mid.
  - Fix: Define the term in the opening paragraph:

        Triads are useful not only as chords in their own right. They also
        supply reference points for learning many other chord types: learn a
        new chord relative to a triad you already know. Move one note of a
        triad up or down by a fret or more and you land on a nearby chord.
        Together, those nearby chords make up the triad's neighborhood.

Faulty causal link in the stacks paragraph.
  - Location: "That is why there are three stacks"
  - Level: mid.
  - Detail: "That" points back to the inversion process. But the actual reason
    there are three stacks is the three possible starting tones, which the
    sentence gives only afterward.
  - Fix:

        There are three stacks, because the six-string run of chord tones can
        start on `1`, `3`, or `5`, and the same string-by-string inversion
        process converts each stack into the next.

The neighborhoods section breaks off for the reference pointer.
  - Location: "The triad neighborhoods discussed above are just a start."
  - Level: mid.
  - Detail: Every other section puts its reference pointer at the end. Here
    the pointer sits between the line clichés and the dom7 material, so the
    section reads as if it ends and then starts again.
  - Fix: Move that paragraph to the end of the section, after the power-chord
    figure.

The conclusion repeats the practice section's prioritizing.
  - Location: "This essay has covered a lot of ground ... It might seem
    daunting."; compare "If your time is limited, learn the major and minor
    triads".
  - Level: mid.
  - Fix: Compress the conclusion's opener so it hands off directly to the
    cost/benefit tally:

        This essay has covered a lot of ground, but the first step, learning
        the major and minor triads, is where the cost-benefit comparison is
        most favorable.

"Finally" introduces a new concept instead of closing a list.
  - Location: "Finally, there are three ways to arrange a triad's chord tones"
  - Level: low.
  - Fix:

        On adjacent strings, a close triad can be arranged three ways,
        depending on which chord tone is lowest. Those arrangements are called
        inversions.

Reference-link tables are heavy and inconsistent with the later sections.
  - Location: "| Triads, by string set |", "| Triads, by stack |", "| Triads,
    by inversion |"
  - Level: low.
  - Optional: yes.
  - Detail: Three one-column tables of four links each, plus a lead-in
    sentence for each. The neighborhoods and overlays sections link inline
    instead.
  - Fix: Replace each table with one sentence, e.g.:

        The triads reference page has the full set by string set:
        [major][tri_ref_ss_maj], [minor][tri_ref_ss_min],
        [diminished][tri_ref_ss_dim], and [augmented][tri_ref_ss_aug].

The pedal-tone bullet modifies the other bullets rather than adding a new
routine.
  - Location: "With either of the first two practice approaches, use a bass
    note"
  - Level: low.
  - Fix: Take it out of the list and make it a plain sentence after the list.

Footnote 1 includes a digression on rotation.
  - Location: "Also note that when looking at the triad inversions one might
    be tempted"
  - Level: low.
  - Optional: yes.
  - Fix: Cut that part down to one sentence:

        For close triads, inversion looks like rotating chord tones across the
        strings, but that view breaks down for spread triads and larger
        chords; the string-by-string method works for all of them.

-->

# TODO

Essay: edit.

Ref page: edit.

# Essay

## Why triads?

Before I studied triads, I was a self-taught intermediate guitarist. If
someone asked me to play a basic chord like Am, I would have reached mainly
for two options:

{%
    include figure
    image_path="/assets/images/triads/am-standard.svg"
    alt="Standard Am voicings"
%}

I understood in an abstract way that there were other ways to voice the chord,
but I had no fluency with them and they did not affect how I thought about
what I was playing.

At the same time, I lacked the ability to fluidly navigate the fretboard when
trying to improvise. I had learned the common scale diagrams for the major
scale and its modes, as well as the major pentatonic, minor pentatonic, and
blues scales. Depending on a song's key, I could move around with some freedom
on limited parts of the fretboard, but there were not many comfort zones and I
could easily find myself lost.

Now things are much better. Much of that comes from practicing more, and with
more focus. But that takes time, which most of us have in short supply.
Another change came from something smaller and more tractable: learning
triads. Now I can fluently play an Am using nine practical shapes spanning the
full neck, and I can do the same for any major or minor chord. More important,
those shapes have become a framework: the lens through which I see the
fretboard.

The internet has no shortage of triad lessons, some quite good. This essay
gathers the essentials in one place: the shapes and how they fit together; the
ways triads lead to other chords; how to practice triads; several links to
video lessons on using them musically; and a [triads reference page][tri_ref]
with many neck diagrams and tables covering the subject.

## Triad construction

A triad is a three-note chord built by stacking two 3rd intervals: start on a
note (the chord root), add the note a 3rd above it (the chord's 3rd), then the
note a 3rd above that (the chord's 5th). Stacking 3rds is the basis of most
chord building in Western music, so triads are where nearly every chord
begins. If intervals, chord tones, and scale degree are unfamiliar, see Marco
Carillo's [overview][yt_carillo], an efficient music theory primer written for
guitarists.

A 3rd interval comes in two sizes: major (four frets) and minor (three frets).
Stacking two of them in every possible way yields four combinations, each
producing a different kind of triad, called its quality. Triads vary in
quality based on their `3` and `5` chord tones, which can be natural, flat
(`b3` and `b5`), or sharp (`#5`).

| 3rds | Triad quality | Chord tones |
| ---- | ------------- | ----------- |
| M M  | Augmented     | `1 3 #5`    |
| M m  | Major (M)     | `1 3 5`     |
| m M  | Minor (m)     | `1 b3 5`    |
| m m  | Diminished    | `1 b3 b5`   |

This essay focuses on triads in close position (close triads, for short),
where the three notes sit — you guessed it — as close together as
possible, on adjacent strings. Close triads are easy to play, widely used, and
readily connected to one another across the neck. Finally, there are three
ways to arrange a triad's chord tones in a playable form on adjacent strings.
Those arrangements are called inversions.

| Triad tones  | Inversion         |
| ------------ | ----------------- |
| `1 3 5`      | Root position     |
| `3 5 1`      | First inversion   |
| `5 1 3`      | Second inversion  |

## Triads, by string set

An effective way to organize your learning of the triad shapes is to begin
horizontally along the neck — in other words, learn the triad inversions
along one group of adjacent strings. There are four such string sets. I
recommend starting on the highest string set, 1-2-3, and working down. In many
musical styles, the two upper string sets are where much of the action
happens: chord voicings that cut through, plus the melodies and solos that sit
on top of them.

| String set | Strings |
| ---------- | ------- |
| Set 1      | 1-2-3   |
| Set 2      | 2-3-4   |
| Set 3      | 3-4-5   |
| Set 4      | 4-5-6   |

We can start with a root position triad on string set 1-2-3:

{%
    include figure
    image_path="/assets/images/triads/maj-root-set1.svg"
    alt="Major triad, root position (key C, string set 1)"
%}

From any chord voicing, finding its next highest inversion is simple:
on each string, advance the chord tone to the next one up the neck. In our
current example, the `1` advances to `3` (on string 3), the `3` advances to
`5` (on string 2), and the `5` advances, in wrap-around fashion, to `1` (on
string 1). That gives us the first inversion C major triad with chord tones `3
5 1`. Applying the same procedure again produces the second inversion, `5 1
3`. Doing it again gives us `1 3 5`, a root position triad an octave above
where we started.[^1]

If we apply that inversion process to all four string sets, we can generate C
major triads across the full neck.

{%
    include figure
    image_path="/assets/images/triads/sets-maj.svg"
    alt="Major triads, by string set (key C)"
%}

Since a minor triad differs from a major triad by only one note (a `b3` rather
than a natural `3`), the minor triads can be memorized as small variations of
the major triads we started with. The other two triad qualities involve
similar kinds of adjustments: the diminished triads are like the minor triads,
but with a `b5`; and augmented triads are like major triads, but with a
`#5`.[^2]

The full listing of triads by string set can be found on the triads reference
page:

| Triads, by string set    |
| ---------------------    |
| [Major][tri_ref_ss_maj]      |
| [Minor][tri_ref_ss_min]      |
| [Diminished][tri_ref_ss_dim] |
| [Augmented][tri_ref_ss_aug]  |

## Triads, by stack

If string sets organize triads horizontally on the neck, stacks organize them
vertically. A stack extends a triad's chord tones across all six strings. Any
three adjacent strings in a stack hold a close triad, so a stack is just four
of the string-set shapes, overlapping in one region of the neck. And because a
stack is a longer run of chord tones, the same string-by-string inversion
process can be used to convert any stack into its neighbor. That is why there
are three stacks: the six-string run of chord tones can start on `1`, `3`, or
`5`.

{%
    include figure
    image_path="/assets/images/triads/stacks-maj.svg"
    alt="Major triads, by stack (key C)"
%}

Although none of the stacks are easily played in full, four-string and
five-string subsets of them are, and they overlap significantly with common
chord grips you probably already know.

Beyond playability, however, is the bigger point: the entire network of triad
shapes — running horizontally on string sets and vertically in stacks —
gives you a neck-spanning grid for visualizing the fretboard and keeping
yourself oriented.

See the triads reference page for the full roster of triad stacks:

| Triads, by stack         |
| ------------------------ |
| [Major][tri_ref_st_maj]      |
| [Minor][tri_ref_st_min]      |
| [Diminished][tri_ref_st_dim] |
| [Augmented][tri_ref_st_aug]  |

## Triads, by inversion

When you learn triads, memorizing the shapes tends to go reasonably fast. What
lags is knowing what is inside them: which chord tone sits on each string and
which inversion the shape represents. This diagram groups the triads by
inversion. Each neck shows one inversion, on all four string sets:

{%
    include figure
    image_path="/assets/images/triads/invs-maj.svg"
    alt="Major triads, by inversion (key C)"
%}

On each neck, notice what stays the same and what changes. The constant is the
intervals between each pair of chord tones. Pay attention to the shapes of
those intervals and you will learn to connect the memorized shapes to the
inversion name and, thus, its chord tones.

| Inversion        | Chord tones | Intervals                |
| ---------------- | ----------- | ------------------------ |
| Root position    | `1 3 5`     | Major 3rd, minor 3rd     |
| First inversion  | `3 5 1`     | Minor 3rd, perfect 4th   |
| Second inversion | `5 1 3`     | Perfect 4th, major 3rd   |

What varies within each neck are the shapes — due to the way a guitar is
tuned. The rule is simple to state: when a shape moves to a higher string set,
the chord tone that lands on the B string moves up one fret; and when moving
to a lower string set, the chord tone that lands on the G string moves down
one fret. Becoming fluent in this kind of shape shifting is not easy, but
close triads are an excellent vehicle to practice the skill.

See the triads reference page for all four triad qualities, by inversion:

| Triads, by inversion      |
| ------------------------- |
| [Major][tri_ref_inv_maj]      |
| [Minor][tri_ref_inv_min]      |
| [Diminished][tri_ref_inv_dim] |
| [Augmented][tri_ref_inv_aug]  |

## Triad neighborhoods

Triads are useful not only as chords in their own right. They also supply a
set of reference points from which to learn many other chord types. The method
rests on a simple idea: learn a new chord relative to one you already know.

We have applied this idea already: each minor triad is a one-note variation of
a major triad, made by lowering its `3` by one fret. But we do not have to
stop there. Lowering the `3` one more fret yields another useful chord
quality, a sus2.

{%
    include figure
    image_path="/assets/images/triads/maj-lower3-set1.svg"
    alt="Major triad, lower the 3 (key C, string set 1)"
%}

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

Starting from a minor triad, the situation is analogous: two ways each to play
min(maj7), min7, and min6.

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

Played in order, these paths are line clichés: one voice moving stepwise
against an otherwise static chord. You will recognize them as some of the most
familiar sounds in popular music. Songs use line clichés in various ways,
more often in part than whole: a line may cover only a few steps, skip one, or
turn back on itself. Some examples, with the motion of the moving voice:

  - "Something": major, `1 7 b7 6`.
  - "Danny Boy": major, `1 7 6`.
  - "My Funny Valentine": minor, `1 7 b7 6`.
  - James Bond theme: minor, `5 #5 6 #5`.

The triad neighborhoods discussed above are just a start. Refer to the triads
reference page for the complete set: every chord tone of the
[major][tri_ref_nb_maj] and [minor][tri_ref_nb_min] triads, moved in both
directions, shown as tables (for the neighborhood as a whole) and fretboard
diagrams (for each chord quality in a neighborhood).

Among such neighboring chords, the dominant 7th deserves special attention,
because it is common in many musical styles. Like all of the 7-chords and
6-chords above, these three-string dom7 voicings are necessarily partial. The
moves above give two kinds: rootless (`3 5 b7`) and shell (`1 3 b7`). In many
situations, the partial chords work fine because the musical context makes the
chord's identity clear. The playability of these simple voicings — and the
fact that you can find them all over the neck — tends to outweigh their lack
of completeness.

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

A third kind of dom7 comes from moving two voices at once: raise both the `3`
and the `5` of a major triad by three frets, and `1 3 5` becomes `1 5 b7`. The
result is a power chord with a `b7`. With no 3rd, it does not commit to major
or minor, which is exactly why it suits the blues, where that line is often
blurred.

{%
    include figure
    image_path="/assets/images/triads/nb-dom7-power.svg"
    alt="Dom7 power chords, by string set (key C, 1 5 b7)"
%}

## Triad overlays

The neighborhoods in the previous section reached new chords by moving one
note of a triad. Overlays reach them another way. Music is always played in a
harmonic context: the chord of the moment, established by the bass, the band,
or the song. Play an ordinary triad (major, minor, diminished, or augmented)
in that context, and the listener can hear its notes relative to the
prevailing harmony — creating, or at least implying, a variant of the
underlying chord.

To illustrate, consider a blues sitting on a I chord of A7. Within that
context, a first-inversion Em triad consists of the open strings on the first
string set: G, B, E. Relative to the A7, those notes are `b7`, `9`, and `5`,
implying an A9. Slide the same shape up two frets for an F#m triad, which has
`1`, `3`, `13` and implies either an A13 or an A6 (the former if `b7` is
active at the moment).

{%
    include figure
    image_path="/assets/images/triads/ov-dom-min-56-inv1.svg"
    alt="Minor triads on 5 and 6 over a dom7 chord, first inversion (key A, string set 1)"
%}

Now recall the inversion process from earlier. If first-inversion Em and F#m
work over A7, so do the other inversions (they all consist of the same notes).
In each inversion, F#m is the same shape as Em, two frets higher. That makes
the two triads easy to learn together and very practical to use in various
combinations to spice up and add movement to an A7 harmony.[^3]

{%
    include figure
    image_path="/assets/images/triads/ov-dom-min-56.svg"
    alt="Minor triads on 5 and 6 over a dom7 chord (key A, string set 1)"
%}

Two other minor triads also work over A7 — Am and Bm, two frets apart. These
chords push the tensions a bit farther and require judicious use: Bm has `9`,
`11`, and `13`, which can imply A13sus4; and Am simply adds `#9`, for an A7#9.

The process underlying those four overlays on an A7 harmony can be generalized
by dropping the note names and instead labelling the triad overlays using
scale degrees relative to the underlying chord's root. In an A7 context, Em is
rooted on the A7's `5`, F#m on its `6`, Bm on its `2`, and Am on its `1`. Over
a dom7 underlying chord in any key, we now know that minor triads built on
those roots will imply the chord qualities discussed above. The reference page
shows all four, in the key of C, on [every string set][tri_ref_ov_dom_min].

Minor triads over a dom7 chord are just one combination among many. The
[triads reference page][tri_ref_ov] lists them all: three underlying chords
(major, minor, dom7), four triad qualities, and twelve possible roots for the
overlays (3 x 4 x 12 = 144 overlays in all). Each row gives the triad's tones
relative to the underlying chord. In cases where the overlay enriches that
chord without changing its quality substantially, the table names the
resulting sound. The tables aim to be complete, not selective, and they cover
more ground than I have explored in my own playing: treat them as a map for
your own experiments.

The reference page also has [neck diagrams][tri_ref_ov_fam] for three families
of overlays that I have spent time with and found useful. We discussed the
first family above: minor triads over a dom7 chord. I use those overlays
regularly in my arranging and playing, especially the triads rooted on the `5`
and `6`. If you learn only one thing from this section, start there. The other
two families are also minor triads, over major and minor underlying chords.
With a single triad quality throughout, and several members sitting two frets
apart, each family is fairly easy to learn as a group and to apply in playable
ways on the guitar.

## Practice advice

The material in this essay has a natural learning order. First come the
basics: the triad shapes for each quality, organized by string set, by stack,
and by inversion. Next are the triad neighborhoods, especially the two paths
through the 7-chords and 6-chords. Then the overlays, where some experimenting
with the minor triad families is enough to start. Last, and hardest, is using
all of it musically. The video lessons at the end of this section are a way
into that.

You do not need all of that to benefit. If your time is limited, learn the
major and minor triads and then go straight to the neighborhoods. Diminished
and augmented triads, and the overlays, can wait.

The basics might look like a big pile, but they are really one small set of
shapes viewed from different angles. Work through them in stages:

  - Major triads: string sets. Start with the highest string set and then work
    your way down through the sets.

  - Major triads: stacks. At this point the shapes will be known; now you are
    learning to connect them vertically.

  - Minor triads. Repeat those two steps for minor triads as one-note
    variations of the major shapes.

  - Diminished triads. Repeat again for diminished triads. I find it helpful
    to visualize them in two ways: like major triads with both non-root tones
    lowered one fret; and as one-note variations of minor triads.

  - Augmented triads. Learn them last, as one-note variations of major triads.
    They are less common, and there is only one shape per string set.

At every stage, learn more than just the chord shapes:

  - Chord tones and inversion name. Playing the triad's notes string by string
    — fingerstyle or with a pick — is a good way to focus your mind on
    this dimension.

  - Shifts to neighbors. Practice shifting from any triad to its same-triad
    neighboring shapes, both along a string set and within a stack.

  - Note names. Do not get bogged down in these details in the beginning.
    Start with shapes, inversions, and chord tones — in other words, the
    triads as generic, moveable units. That said, practicing triads in
    specific keys, especially the common guitar keys, is a good way to build
    up note name fluency across the fretboard.

A good companion for this work is Alex Farran's [Triad survival
guide][yt_farran_survival]. It is a full lesson on the same material — the
inversions on each string set, and the stacks — with play-along exercises
for practicing them. Use this essay, the triads reference page, and that video
together to build up your fluency in the basics.

As a vehicle for all of this practice, use chord progressions and cycles:

  - Progression using every voicing. Start with any chord progression
    involving triad qualities you have learned. For each chord in the
    progression, play every triad voicing (either on a string set or within a
    stack) at a steady tempo you can maintain.

  - Harmonized major scale. If you know how to harmonize a major scale with
    triads (see the [Carillo][yt_carillo] video), work on playing the full
    triad scale on a string set. This can be done horizontally, along the full
    neck, but even more useful is to play a triad scale as compactly as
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

The harder step is making that kind of practice sound like music. The video
lessons below help with it. Each starts with little more than a chord or
progression and the triad shapes, played at first like an etude, and then
moves toward musical phrasing: varying the rhythm, sliding or hammering into
triad tones, and working nearby scale tones into the lines (the triad
neighborhoods idea in action).

  - Tomo Fujita: the [Axis progression][yt_fujita] (G D Em C).

  - Alon Albagli: [major triads][yt_albagli] in the key of C (F G C).

  - Alex Farran: the [Andalusian cadence][yt_farran_soloing] (Am G F E).

  - Alex Farran: [minor blues soloing][yt_farran_blues].

  - Alex Farran: the [low string sets][yt_farran_low].

  - Matthew Lee: [minor triad overlays][yt_lee] over a C major chord.

## Low cost, big payoff

This essay has covered a lot of ground: four triad qualities, three ways of
organizing them, the neighborhoods, the overlays, and a list of practice
routines. It might seem daunting. But focus on the first steps — simply
learning the major and minor triads — where the cost-benefit comparison is
especially favorable.

Start with the costs. Each quality has 12 voicings but only 9 unique shapes,
because the two lowest string sets share theirs. Major and minor together make
18 shapes. Every one of them sits on three adjacent strings, and all are easy
to play. They also come in pairs: each minor shape is a major shape with its
3rd lowered one fret. The whole batch — [major][tri_ref_ss_maj] and
[minor][tri_ref_ss_min] — fits on one sheet of paper, even when drawn as
roomy, full-neck diagrams.

Beyond the shapes, you need to know which chord tone sits on each string. That
takes some practice to gain fluency, but it is not much to memorize. The
learning tends to come in a burst of initial study, followed by occasional
touch-ups as the shapes turn up in your playing. It can be a long-term project
that never demands much time at once. To be clear, this tally of costs covers
the knowledge only. Learning how to use the shapes musically is a longer
project.

Now consider the benefits. Because the 18 shapes are moveable, they can be
used to express every major and minor chord, in every key, across the full
neck. Major and minor chords make up a large share of the chords you are
likely to play, so that single-page worth of knowledge is doing a lot of
useful work.

The larger benefit is harder to count. Laid out across the neck, the shapes
form a grid, and that grid becomes a framework for much of what you play.
Other chord voicings make sense as variations on nearby triads. Melody and
solo notes have locations relative to the chord of the moment. When
improvising, the triads offer landing spots and reference points. And wherever
your hand happens to be, familiar shapes are close by, so you stay oriented
instead of retreating to a few comfort zones. That is what it means to see the
fretboard through triads.

--------

[tri_ref]: /triads-reference/
[yt_carillo]: https://www.youtube.com/watch?v=5EfGXzz3DGc
[tri_ref_ss_maj]: /triads-reference/#major-ss
[tri_ref_ss_min]: /triads-reference/#minor-ss
[tri_ref_ss_dim]: /triads-reference/#diminished-ss
[tri_ref_ss_aug]: /triads-reference/#augmented-ss
[tri_ref_st_maj]: /triads-reference/#major-st
[tri_ref_st_min]: /triads-reference/#minor-st
[tri_ref_st_dim]: /triads-reference/#diminished-st
[tri_ref_st_aug]: /triads-reference/#augmented-st
[tri_ref_inv_maj]: /triads-reference/#major-inv
[tri_ref_inv_min]: /triads-reference/#minor-inv
[tri_ref_inv_dim]: /triads-reference/#diminished-inv
[tri_ref_inv_aug]: /triads-reference/#augmented-inv
[tri_ref_nb_maj]: /triads-reference/#major-nb
[tri_ref_nb_min]: /triads-reference/#minor-nb
[tri_ref_ov_dom_min]: /triads-reference/#fam-dom-min
[tri_ref_ov]: /triads-reference/#triad-overlays
[tri_ref_ov_fam]: /triads-reference/#ov-families
[yt_farran_survival]: https://www.youtube.com/watch?v=68PWHbRGSbA
[yt_fujita]: https://youtu.be/8FWIjbK2TMg?t=669
[yt_albagli]: https://www.youtube.com/watch?v=zPI-bp7Hkyg
[yt_farran_soloing]: https://www.youtube.com/watch?v=lj1rskI26zk
[yt_farran_blues]: https://www.youtube.com/watch?v=oWEF6DPevro
[yt_farran_low]: https://www.youtube.com/watch?v=NVlo2kE5Ads
[yt_lee]: https://www.youtube.com/watch?v=3Gnzfe0_tdc
[fingerstyle_five]: https://www.fretboardconfidential.com/products/the-fingerstyle-five

[^1]: The inversion process also works in the other direction (down the neck)
    and with larger chords. For example, a common dom7 voicing is `1 x b7 3 5
    x` (`x` marks an unplayed string). Proceeding string by string, advance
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

[^3]: I learned this useful blues move from David Hamburger via his
    [Fingerstyle Five][fingerstyle_five] guitar lesson membership. The
    specific example in the essay — Em and F#m over an A7 — led me to think
    about this topic more systematically.

