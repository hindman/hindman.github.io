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
    ## Triad neighborhoods
    ## Triad overlays
    ## Practice advice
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
vertically. A stack extends a triad's chord tones across all six strings. Any
three adjacent strings in a stack hold a close triad, so a stack is just four
of the string-set shapes, overlapping in one region of the neck. And because a
stack is a longer run of chord tones, the same string-by-string inversion
process can be used to convert any stack into its neighbor. That is why there
are three stacks: the six-string run of chord tones can start on `1`, `3`, or
`5`.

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
6-chords above, these three-string dom7 voicings are necessarily partial. The
moves above give two kinds: rootless (`3 5 b7`) and shell (`1 3 b7`). In many
situations, the partial chords work fine because the musical context makes
the chord's identity clear. The playability of these simple voicings — and
the fact that you can find them all over the neck — tends to outweigh their
lack of completeness.

    [diag: fretwork sets 3 5 b7, title "C7, rootless (3 5 b7), by string
    set"]

    [diag: fretwork sets 1 3 b7, title "C7, shell (1 3 b7), by string set"]

A third kind comes from moving two voices at once: raise both the `3` and
the `5` of a major triad by three frets, and `1 3 5` becomes `1 5 b7`. The
result is a power chord with a `b7` on top. With no 3rd, it does not commit
to major or minor, which is exactly why it suits the blues, where that line
is often blurred. On the lower string sets especially, it is a strong,
punchy voicing of the dominant 7th.

    [diag: fretwork sets 1 5 b7, title "C7, power b7 (1 5 b7), by string
    set"]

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

    [diag: fretwork overlays 5 6 --key A --base dom7 --sets 1 --invs 1
    --nfrets 5, title "Em and F#m over A7". Needs fretwork change: for
    overlays, --invs should select the overlay triad's own inversion.]

Now recall the inversion process from earlier. If first-inversion Em and F#m
work over A7, so do the other inversions (they all consist of the same notes).
In each inversion, F#m is the same shape as Em, two frets higher. That makes
the two triads easy to learn together and very practical to use in various
combinations to spice up and add movement to an A7 harmony.

    [diag: fretwork overlays 5 6 --key A --base dom7 --sets 1, title "Em and
    F#m over A7, string set 3-2-1"]

    [footnote: credit David Hamburger with teaching me this useful blues move.
    That example played a big part in pushing me to think about this topic
    more systematically.]

Two other minor triads also work over A7 — Am and Bm, two frets apart. These
chords push the tensions a bit farther and require judicious use: Bm has `9`,
`11`, and `13`, which can imply A13sus4; and Am simply adds `#9`, for an A7#9.

    [links: reference page, minor triads over a dom7 chord, all string sets]

The process underlying those four overlays on an A7 harmony can be
generalized, if we drop the note names and instead label the triad overlays
using scale degrees relative to the underlying chord's root. In an A7 context,
Em is rooted on the A7's `5`, F#m on its `6`, Bm on its `2`, and Am on its
`1`. Over a dom7 underlying chord in any key, we now know that minor triads
built on those roots will imply the chord qualities discussed above.

Minor triads over a dom7 chord are just one combination among many. The triads
reference page [link] lists them all: three underlying chords (major, minor,
dominant 7), four triad qualities, and twelve possible roots for the overlays
(3 x 4 x 12 = 144 overlays in all). Each row gives the triad's tones relative
to the underlying chord. In cases where the overlay enriches that chord
without changing its quality substantially, the table names the resulting
sound. The tables aim to be complete, not selective, and they cover more
ground than I have explored in my own playing: treat them as a map for your
own experiments.

The reference page also has neck diagrams [link] for three families of
overlays that I have spent time with and found useful. We discussed the first
family above: minor triads over a dom7 chord. I use those overlays regularly
in my arranging and playing, especially the triads rooted on the `5` and `6`.
If you learn only one thing from this section, start there. The other two
families are also minor triads, over major and minor underlying chords. With a
single triad quality throughout, and several members sitting two frets apart,
each family is fairly easy to learn as a group and to apply in playable ways
on the guitar.

## Practice advice

The material in this essay has a natural learning order. First come the
basics: the triad shapes for each quality, organized by string set, by stack,
and by inversion. Next are the triad neighborhoods, especially the two paths
through the 7-chords and 6-chords. Then the overlays, where some experimenting
with the minor triad families is enough to start. Last, and hardest, is using
all of it musically, which is the subject of the next section.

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

## Musical applications

An essay can lay out the triad shapes, document how they connect on a
fretboard, and relate them to other chord types. It cannot directly illustrate
their musical potential. For that, a useful step is to watch skilled players
put the shapes to work. The videos below are the ones I have found most
useful.

Start with Alex Farran's [Triad survival guide][yt_farran_survival]. It is a
full lesson on the basics covered here — the inversions on each string set,
and the stacks — with play-along exercises for practicing them and a first
taste of how they sound in real music. Paired with the Triads Reference Page,
it is a good way to turn the material in this essay into useful practice
routines.

The following videos show musicians using triads in real playing. They start
with little more than a chord progression and the triad shapes, then turn that
into music: varying the rhythm, sliding or hammering into triad tones, and
working nearby scale tones into what they play (the triad neighborhoods idea
in action).

  - Tomo Fujita: the [Axis progression][yt_fujita] (G D Em C).

  - Alon Albagli: [major triads][yt_albagli] in the key of C (F G C).

  - Alex Farran: the [Andalusian cadence][yt_farran_soloing] (Am G F E).

  - Alex Farran: [minor blues soloing][yt_farran_blues].

  - Alex Farran: the [low string sets][yt_farran_low].

Finally, a few videos on more advanced or specialized topics:

  - Alex Farran: [spread triads][yt_farran_spread].

  - Matthew Lee: [minor triad overlays][yt_lee] over a C major chord.

  - Alex Farran: [slide guitar][yt_farran_slide].

[yt_farran_survival]: https://www.youtube.com/watch?v=68PWHbRGSbA
[yt_albagli]: https://www.youtube.com/watch?v=zPI-bp7Hkyg
[yt_fujita]: https://youtu.be/8FWIjbK2TMg?t=669
[yt_farran_soloing]: https://www.youtube.com/watch?v=lj1rskI26zk
[yt_farran_blues]: https://www.youtube.com/watch?v=oWEF6DPevro
[yt_farran_low]: https://www.youtube.com/watch?v=NVlo2kE5Ads
[yt_farran_spread]: https://www.youtube.com/watch?v=fvvIc93f-EU
[yt_lee]: https://www.youtube.com/watch?v=3Gnzfe0_tdc
[yt_farran_slide]: https://www.youtube.com/watch?v=pnLfSVxWNIE

## The power of triads

This essay has covered a lot of ground: four triad qualities, three ways of
organizing them, the neighborhoods, the overlays, and a list of practice
routines. Taken together, it might look daunting. It should not. The first
step of the practice plan, the major and minor triads and nothing more, pays
for itself, and both its costs and its benefits are easy to state.

Start with the costs. Each quality has 12 voicings but only 9 unique shapes,
because the two lowest string sets share theirs. Major and minor together
make 18 shapes. Every one of them sits on three adjacent strings, and all are
easy to play. They are also closely related: each minor shape is a major
shape with one note lowered a fret, so the second nine build directly on the
first. The whole set fits on a single sheet of paper.

    [verify: 18 shapes (or all 24 voicings) on one printed sheet.]

Beyond the shapes, you need to know which chord tone sits on each string.
That takes some practice, but it is not much to memorize. The learning tends
to come in a burst of initial study, followed by occasional touch-ups as the
shapes turn up in your playing. It can be a long-term project that never
demands much time at once. To be clear, these costs cover the knowledge only.
Using the shapes musically is open-ended work, like everything else on the
guitar.

Now the benefits. The shapes are moveable, so 18 shapes are far more than 18
chords. They give you every major and minor chord, in every key, with 12
voicings of each spread across the full neck. Major and minor chords make up
a large share of the chords in the songs you are likely to play, so this is
knowledge you will use constantly.

The larger benefit is harder to count. Laid out across the neck, the shapes
form a grid. Wherever your hand happens to be, a familiar triad is close by,
and you know which of its notes is the `1`, the `3`, and the `5`. That keeps
you oriented, and it lets you spot the musical possibilities around you: the
next chord in the progression, a melody note, a place to land a phrase. This
is what I mean by seeing the fretboard through triads.

The neighborhoods and overlays build on that foundation. They are worth
learning, but they can wait until the major and minor triads feel like home.

If someone had pointed me toward triads in the early 1980s, instead of toward
chord books like the one below, I would have learned the guitar a good deal
faster. As it was, it took me 40 years to find them.

    [image: a page from an old-school chord book]

PLAN:

    Replaces the old snippet below. Supersedes the raw notes where they
    differ.

    Framing

      - A cost-benefit argument, not a polemic. The guitar (mis)education
        gripes are saved for their own essay.

      - Scope: the super-minimal plan only. Just the basics, just major and
        minor. State outright that this is the first step of the plan in
        Practice advice, and that even this step alone pays for itself. That
        keeps the two sections consistent without editing Practice advice.

      - Section title: "The power of triads" fits the old snippet better
        than this framing. Consider something about a small investment.

    Order of points

      1. Opening. The essay covered a lot, and it could look daunting. It
         is not, if you think in cost-benefit terms. The YouTube foil
         (lessons marketed as simple routes into a "difficult" subject) gets
         a clause at most, or is dropped.

      2. Costs.

         - 18 shapes: 9 unique shapes x 2 qualities. All three-string, all
           easy to play, and closely related (minor is a one-note variation
           of major), so the knowledge builds on itself.

         - The full set fits on a single sheet of paper. [Verify. Should be
           easily true for the 18 shapes, or for all 24 voicings.]

         - Connecting the shapes to chord tones. Takes practice, but not a
           daunting thing to memorize.

         - How the learning goes: a big burst of initial study, then
           periodic touch-ups over the long run. Say this once.

         - Concede the limit: the knowledge is cheap; using it musically is
           open-ended, as with everything on guitar.

      3. Benefits.

         - The shapes are moveable, so 18 shapes buy every major and minor
           chord, in every key, across the whole neck: 12 voicings each.
           (Keep this point from the old snippet; it is the multiplier.)

         - A high percentage of the chords in songs are major or minor, and
           these voicings are all practical.

         - Last, because strongest and because it echoes the title: the
           neckwide grid of shapes is a mental and visual framework for
           staying oriented on the fretboard and spotting nearby musical
           possibilities.

      4. What comes later. One sentence: neighborhoods and overlays are what
         this foundation makes possible, not part of the deal being priced
         here.

      5. Close. If only someone had pointed me toward triads in the early
         1980s instead of those old-school cowboy chord books, my learning
         would have gone a lot faster. [image: chord book page] One or two
         sentences, rueful rather than polemical; ties back to the 40 years
         in "Why triads?".

    Dropped

      - The complaint about full-grip cowboy chords for beginners.

      - Neighborhoods as part of the costs and benefits.

      - The chord-book page as a cost comparison (it moves to the close).

OLD SNIPPET:

    Because the technical explanation for triad construction is quite simple,
    and because some readers might already know this material, it is easy to
    gloss over how powerful this knowledge can be. We started with C major
    triads and we have 12 voicings to memorize (or 9 unique shapes, since the
    two lowest string sets are structurally identical). But those shapes are
    **moveable**, which means the same shapes work for all major triads. In
    other words, at the cost of memorizing a tiny amount of information, we
    have a way to play every major triad across the full neck. And the shapes
    are easy to play. Indeed, they are easier to play than most of the
    full-grip, open-position cowboy chords shoved at beginner guitarists in
    most guitar education. Easy to memorize, easy to play, versatile (all
    major triads, not just specific grips), and exhaustive (covering the full
    neck). If you have ever used an old-school guitar chord book, you realize
    how misconceived and impotent they were relative to teaching a beginner
    about triads.

RAW NOTES:

    The current blurb above is a quick burst of thoughts, plus some polemics.

    Although I hold some spicy opinions on the topic of guitar (mis)education,
    that probably deserves an essay of its own where I can really dig in and
    push the rhetorical buttons.

    Maybe a better conclusion is not to complain about full-grip cowboy chords
    (a terrible thing to ask beginners to play: physically difficult and not
    flexible/powerful knowledge) but to push simultaneously against two
    things:

      - In spite of my practicing advice, studying triads might seem daunting.

      - And some YouTube guitar instruction promotes itself by offering simple
        ways to learn the "difficult" subject of triads.

    Both of those are incorrect if you think about the topic in strict
    cost-benefit terms. The biggest increment of immediate guitar playing
    improvement -- at least in my experience -- comes from the core program
    described in the advice section (maj, min, and two of the neighborhoods).

    Benefits:

      - A high % of chords in songs are major or minor. You obtain fluency in
        playing them across the neck -- 12 voicings each. And the chords are
        all easy to play -- super practical.

      - That neckwide grid of shapes creates a mental/visual framework for
        getting yourself oriented on the fretboard and spotting nearby musical
        possibilities.

      - And you get exposure to the idea of seeing chords nearby those triads
        -- and fluency in two high-value use examples.

    Costs are quite meagre:

      - 9 shapes x 2 qualities: 18 3-string shapes. Roughly equivalent to one
        page from one of those old-school chord books [include image]. But
        this page is even simpler than those books, because they are all
        three-string shapes, and the shapes are closely related: the knowledge
        builds upon itself.

      - Some work to connect the shapes to chord tones. Takes some practice,
        but not a daunting thing to memorize. This is also the kind of thing
        where you make progress in chunks: big burst in the initial studying;
        with periodic reminders/touchups to solidify the knowledge and make it
        more fluent. This can be a long-term project that does not require a
        huge time commitment.

      - Some work to learn the two neighborhood sequences. Sort of like
        learning another batch of shapes. More work, yes, but not a massive
        volume of material -- approx equiv to the 18 shapes above. Same point
        here: you learn it in one burst of study; periodic refresher/reminder
        work over the long run as you come across usage opportunities.

