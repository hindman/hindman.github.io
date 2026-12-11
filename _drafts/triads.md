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

-->

# TODO

Diagram: standard Am voicings (Why triads?).

Ref page: link to this essay (once its URL is known).

# Essay

## Why triads?

Before I studied triads, I was a self-taught intermediate guitarist. If
someone asked me to play a basic chord like Am, I would have reached mainly
for two options:

    [diag: standard Am voicings: open strings and at 5th]

I understood in an abstract way that there were other ways to voice the chord,
but I had no fluency with them and they did not affect how I thought about
what I was playing.

At the same time, I lacked the ability to fluidly navigate the fretboard when
trying to improvise. I had learned the common scale diagrams for the major
scale and its modes, as well as the major pentatonic, minor pentatonic, and
blues scales. Depending on a song's key, I could move around with some freedom
on limited parts of the fretboard, but there were not many comfort zones and
I could easily find myself lost.

Now things are much better. Much of that comes from practicing more, and with
more focus, but that takes time, which most of us have in short supply.
Another change came from something smaller and more tractable: learning
triads. I can play an Am using nine practical shapes spanning the full neck,
and I can do the same for any major or minor chord. More important, those shapes have
become a framework: the lens through which I see the fretboard.

The internet has no shortage of triad lessons, some quite good. This essay
gathers the essentials in one place: the shapes and how they fit together; the
ways triads lead to other chords; how to practice triads; several links to
video lessons on using them musically; and a [triads reference page][ref]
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

| String set | Strings |
| ---------- | ------- |
| Set 1      | 1-2-3   |
| Set 2      | 2-3-4   |
| Set 3      | 3-4-5   |
| Set 4      | 4-5-6   |

We can start with a root position triad on string set `3-2-1`:

{%
    include figure
    image_path="/assets/images/triads/maj-c-root-set1.svg"
    alt="Major C triad"
%}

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

{%
    include figure
    image_path="/assets/images/triads/sets-maj.svg"
    alt="Major triads, by string set (key C)"
%}

Since a minor triad differs from a major triad by only one note (a `b3` rather
than a natural `3`), the minor triads can be memorized as small variations of
the major triads we started with. The other two triad qualities involve
similar kinds of adjustments: the diminished triads are like the minor triads,
but with a `b5`; and augmented triads are like major triads, but with a `#5`.[^2]

The full listing of triads by string set can be found on the Triads Reference
Page:

| Quality    | Triads, by string set |
| ---------- | --------------------- |
| Major      | [diagram][ref_ss_maj] |
| Minor      | [diagram][ref_ss_min] |
| Diminished | [diagram][ref_ss_dim] |
| Augmented  | [diagram][ref_ss_aug] |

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

See the Triads Reference Page for the full roster of triad stacks:

| Quality    | Triads, by stack      |
| ---------- | --------------------- |
| Major      | [diagram][ref_st_maj] |
| Minor      | [diagram][ref_st_min] |
| Diminished | [diagram][ref_st_dim] |
| Augmented  | [diagram][ref_st_aug] |

## Triads, by inversion

When you learn triads, memorizing the shapes tends to go reasonably fast. What
lags is knowing what is inside them: fluently grabbing a shape without
immediately knowing which of its notes is the root, or which inversion you are
playing. This diagram groups the triads by inversion: each neck shows one
inversion, on all four string sets:

{%
    include figure
    image_path="/assets/images/triads/invs-maj.svg"
    alt="Major triads, by inversion (key C)"
%}

On each neck, notice what stays the same and what changes. The constant is the
intervals between each pair of chord tones. Pay attention to the shapes of
those intervals and you will learn to connect the memorized shapes to the
inversion name and, thus, its chord tones.

| Inversion        | Chord tones | Intervals |
| ---------------- | ----------- | --------- |
| Root position    | 1 3 5       | M3, m3    |
| First inversion  | 3 5 1       | m3, P4    |
| Second inversion | 5 1 3       | P4, M3    |

What varies within each neck are the shapes — due to the way a guitar is tuned.
The rule is simple to state: when a shape moves to a higher string set, the
chord tone that lands on the B string moves up one fret; and when moving to a
lower string set, the chord tone that lands on the G string moves down one
fret. Becoming fluent in this kind of shape shifting is not easy, but close
triads are an excellent vehicle to practice the skill.

See the Triads Reference Page for all four triad qualities, by inversion:

| Quality    | Triads, by inversion   |
| ---------- | ---------------------- |
| Major      | [diagram][ref_inv_maj] |
| Minor      | [diagram][ref_inv_min] |
| Diminished | [diagram][ref_inv_dim] |
| Augmented  | [diagram][ref_inv_aug] |

## Triad neighborhoods

Triads are useful not only as chords in their own right. They also supply a
set of reference points from which to learn many other chord types. The
method rests on a simple idea: learn a new chord relative to one you already
know.

We have applied this idea already: each minor triad is a one-note variation
of a major triad, made by lowering its `3` by one fret. But we do not have to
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

Played in order, these paths are line clichés: one voice moving stepwise
against an otherwise static chord. You will recognize them as some of the most
familiar sounds in popular music. Songs use line clichés in various ways, more
often in part than whole: a line may cover only a few steps, skip one, or turn
back on itself. Some examples, with the motion of the moving voice:

  - "Something": major, `1 7 b7 6`.
  - "Danny Boy": major, `1 7 6`.
  - "My Funny Valentine": minor, `1 7 b7 6`.
  - James Bond theme: minor, `5 #5 6 #5`.

The triad neighborhoods discussed above are just a start. Refer to the [Triads
Reference Page][ref_nb] for the complete set: every chord tone of the
[major][ref_nb_maj] and [minor][ref_nb_min] triads, moved in both directions,
shown as tables and fretboard diagrams.

Among such neighboring chords, the dominant 7th deserves special attention,
because it is common in many musical styles. Like all of the 7-chords and
6-chords above, these three-string dom7 voicings are necessarily partial. The
moves above give two kinds: rootless (`3 5 b7`) and shell (`1 3 b7`). In many
situations, the partial chords work fine because the musical context makes
the chord's identity clear. The playability of these simple voicings — and
the fact that you can find them all over the neck — tends to outweigh their
lack of completeness.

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

A third kind comes from moving two voices at once: raise both the `3` and
the `5` of a major triad by three frets, and `1 3 5` becomes `1 5 b7`. The
result is a power chord with a `b7` on top. With no 3rd, it does not commit
to major or minor, which is exactly why it suits the blues, where that line
is often blurred. On the lower string sets especially, it is a strong,
punchy voicing of the dominant 7th.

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
string set: `G`, `B`, `E`. Relative to the A7, those notes are `b7`, `9`, and
`5`, implying an A9. Slide the same shape up two frets for an F#m triad, which
has `1`, `3`, `13` and implies either an A13 or an A6 (the former if `b7` is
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
combinations to spice up and add movement to an A7 harmony.

{%
    include figure
    image_path="/assets/images/triads/ov-dom-min-56.svg"
    alt="Minor triads on 5 and 6 over a dom7 chord (key A, string set 1)"
%}

    [footnote: credit David Hamburger with teaching me this useful blues move.
    That example played a big part in pushing me to think about this topic
    more systematically.]

Two other minor triads also work over A7 — Am and Bm, two frets apart. These
chords push the tensions a bit farther and require judicious use: Bm has `9`,
`11`, and `13`, which can imply A13sus4; and Am simply adds `#9`, for an A7#9.

The process underlying those four overlays on an A7 harmony can be
generalized, if we drop the note names and instead label the triad overlays
using scale degrees relative to the underlying chord's root. In an A7 context,
Em is rooted on the A7's `5`, F#m on its `6`, Bm on its `2`, and Am on its
`1`. Over a dom7 underlying chord in any key, we now know that minor triads
built on those roots will imply the chord qualities discussed above. The
reference page shows all four, in the key of C, on
[every string set][ref_ov_dom_min].

Minor triads over a dom7 chord are just one combination among many. The [triads
reference page][ref_ov] lists them all: three underlying chords (major, minor,
dominant 7), four triad qualities, and twelve possible roots for the overlays
(3 x 4 x 12 = 144 overlays in all). Each row gives the triad's tones relative
to the underlying chord. In cases where the overlay enriches that chord without
changing its quality substantially, the table names the resulting sound. The
tables aim to be complete, not selective, and they cover more ground than I
have explored in my own playing: treat them as a map for your own experiments.

The reference page also has [neck diagrams][ref_ov_fam] for three families of
overlays that I have spent time with and found useful. We discussed the first
family above: minor triads over a dom7 chord. I use those overlays regularly
in my arranging and playing, especially the triads rooted on the `5` and `6`.
If you learn only one thing from this section, start there. The other two
families are also minor triads, over major and minor underlying chords. With a
single triad quality throughout, and several members sitting two frets apart,
each family is fairly easy to learn as a group and to apply in playable ways
on the guitar. For the family over a major chord, see Matthew Lee's
[lesson][yt_lee] on minor triad overlays over C major.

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
    to visualize them in two ways: like major triads with the both non-root
    tones lowered one fret; and as one-note variations of minor triads.

  - Augmented triads. Learn them last, as one-note variations of major triads.
    They are less common, and there is only one shape per string set.

At every stage, learn more than just the chord shapes:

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

A good companion for this work is Alex Farran's [Triad survival
guide][yt_farran_survival]. It is a full lesson on the same material — the
inversions on each string set, and the stacks — with play-along exercises for
practicing them. Use this essay, the Triads Reference Page, and that video
together to build up your fluency in the basics.

As a vehicle for all of this practice, use chord progressions and cycles:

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

The harder step is making that kind of practice sound like music. The video
lessons below help with it. Each starts with little more than a chord
progression and the triad shapes, played at first like an etude, and then
moves toward musical phrasing: varying the rhythm, sliding or hammering into
triad tones, and working nearby scale tones into the lines (the triad
neighborhoods idea in action).

  - Tomo Fujita: the [Axis progression][yt_fujita] (G D Em C).

  - Alon Albagli: [major triads][yt_albagli] in the key of C (F G C).

  - Alex Farran: the [Andalusian cadence][yt_farran_soloing] (Am G F E).

  - Alex Farran: [minor blues soloing][yt_farran_blues].

  - Alex Farran: the [low string sets][yt_farran_low].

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
3rd lowered one fret. All of the shapes fit easily on a single sheet of paper.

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

[yt_farran_survival]: https://www.youtube.com/watch?v=68PWHbRGSbA
[yt_albagli]: https://www.youtube.com/watch?v=zPI-bp7Hkyg
[yt_fujita]: https://youtu.be/8FWIjbK2TMg?t=669
[yt_farran_soloing]: https://www.youtube.com/watch?v=lj1rskI26zk
[yt_farran_blues]: https://www.youtube.com/watch?v=oWEF6DPevro
[yt_farran_low]: https://www.youtube.com/watch?v=NVlo2kE5Ads
[yt_farran_spread]: https://www.youtube.com/watch?v=fvvIc93f-EU
[yt_lee]: https://www.youtube.com/watch?v=3Gnzfe0_tdc
[yt_farran_slide]: https://www.youtube.com/watch?v=pnLfSVxWNIE
[yt_carillo]: https://www.youtube.com/watch?v=5EfGXzz3DGc

[ref]: /triads-reference/
[ref_ss_maj]: /triads-reference/#major-ss
[ref_ss_min]: /triads-reference/#minor-ss
[ref_ss_dim]: /triads-reference/#diminished-ss
[ref_ss_aug]: /triads-reference/#augmented-ss
[ref_st_maj]: /triads-reference/#major-st
[ref_st_min]: /triads-reference/#minor-st
[ref_st_dim]: /triads-reference/#diminished-st
[ref_st_aug]: /triads-reference/#augmented-st
[ref_inv_maj]: /triads-reference/#major-inv
[ref_inv_min]: /triads-reference/#minor-inv
[ref_inv_dim]: /triads-reference/#diminished-inv
[ref_inv_aug]: /triads-reference/#augmented-inv
[ref_nb]: /triads-reference/#triad-neighborhoods
[ref_nb_maj]: /triads-reference/#major-nb
[ref_nb_min]: /triads-reference/#minor-nb
[ref_ov]: /triads-reference/#triad-overlays
[ref_ov_dom_min]: /triads-reference/#fam-dom-min
[ref_ov_fam]: /triads-reference/#ov-families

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
