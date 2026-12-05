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
    one-note variations of minor shapes. [Also helpful: start from major
    shape and lower everything except the `1`; helps you learn dim triads
    and focus attention on roots at same time; also keeps maj triads
    as the reference point across the board.]

  - Augmented triads. Learn them last, as one-note variations of major triads.
    They are less common, and there is only one shape per string set.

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

## Overlaying triads -- previous draft A

Triads can also be played on top of other chords. The setting is a familiar
one for guitarists: a bass note holds down the root (from the bass player or
your own thumb), the band and the song establish the chord, and you play a
triad above it. The triad need not contain the base chord's tones, because
the listener already knows what the chord is. A pianist might do something
similar with a shell voicing in the left hand and a triad in the right. The
guitarist usually has only the bass note underneath, so context does more of
the work.

Two examples show the idea. Over an A7 in a blues, Em and F#m triads (the v
and vi minor triads, relative to the bass) are staple arranging moves: they
make the chord sound like A9 and A13 and give a static chord some motion.
Over an Am vamp, a Bm triad (ii over i) produces a lush min6/9.

Jazz players will recognize this as upper-structure triads. That tradition is
mostly about dominant 7 chords and altered, outside sounds — tension headed
somewhere. Our scope is different: static harmonies, inside colors, and three
base chords (major, minor, and dominant 7).

The universe is small enough to enumerate: 3 base chords, 4 triad qualities,
12 triad roots, for 144 combinations. The Triads Reference Page lists them all,
and most are not useful. The test we applied is whether an overlay embellishes
the base chord without changing it: the result should still sound like the
same chord, enriched, whether you hold it or pass through it. The full rules
are on the reference page, and a few calls were made by ear, but three ideas
drive most of the verdicts:

  - Half steps above chord tones clash. A `b9` over the root, a `b13` over
    the 5th, or an `11` over the 3rd forms a minor 9th, the harshest
    interval in tonal harmony. Invert the pair — the 4th voiced below the
    3rd — and it becomes a major 7th, which is fine.

  - The `11` displaces the `3`. Without the 3rd present, the chord becomes a
    sus. With the root, the overlay sounds like the IV chord (D/A over A).
    With the 7th, it contains the tritone of the base chord's own V7, and the
    chord sounds like it wants to resolve somewhere else.

  - Familiar chords become chord changes. An overlay that spells one of the
    key's familiar chords is heard as a change of harmony, not a color: IV
    over a major chord, or bIII, bVII, or V over a minor chord.

    [link: reference page, overlays section]

The main finding concerns triad quality: minor triads make the best overlays.
Major triads tend to take over and sound like a new chord. Minor triads blend
in, and the base chord simply sounds richer.

The useful minor triads fall into a family for each base chord: the minor
triads of the matching mode, played over the bass. Roman numerals give the
overlay's root relative to the bass, and the examples use A as the bass note.

| Base chord | Mode       | Minor triads | Over A           | Spice           |
| ---------- | ---------- | ------------ | ---------------- | --------------- |
| Major      | Ionian     | ii iii vi    | Bm C#m F#m       | vii (G#m)       |
| Dominant 7 | Mixolydian | ii v vi      | Bm Em F#m        | i (Am)          |
| Minor      | Dorian     | (i) ii v     | (Am) Bm Em       | .               |

Over a major chord, the family yields 6/9sus4 (ii), maj7 (iii), and maj6
(vi), with vii adding a Lydian maj9#11. Over a dominant 7, it yields 13sus4
(ii), 9 (v), and 13 (vi), with i producing the 7#9. Over a minor chord, ii
gives min6/9 and v gives min9; the i in parentheses is the base chord's own
triad, the home shape the others slide from. Notice that iii and v trade
places between the major and dominant families. The difference is the 7th:
the minor iii triad contains the major 7th, which suits a major chord but not
a dominant one, while the minor v triad contains the `b7`, which works the
opposite way.

The practical way to learn a family is as a batch of nearby shapes around a
bass root you already know. The members are often only one or two frets
apart, so moving among them is a matter of small slides on one string set.

    [diag: fretwork overlays 5 6 1 2 --sets 1, title "Minor triads over A7,
    string set 3-2-1"]

    [links: reference page, overlay families (all three families, all
    string sets)]

A few major-triad overlays are worth knowing as singles. Over a major chord,
the V triad gives a maj9 and the II triad gives a bright Lydian sound
(6/9#11). Over a dominant 7, the II and bIII triads sit one fret apart and
produce 13#11 and 7#9.

All of these verdicts come with caveats. Whether an overlay works depends on
the voicing, on timing (a color that is too strong to hold can work fine in
passing), and on the song. The 7#9 is the home chord of "Purple Haze" but an
outside color in many blues contexts.

The payoff is less a discovery than a shortcut. The useful space is small —
about 25 of the 144 combinations — and much of it consists of moves that
experienced players already know. But organized this way, a handful of triads
you already know become a palette of colors for each base chord.

## Overlaying triads -- previous draft B

The previous section changed a triad's notes to reach a new chord. This one
leaves the triad alone and changes what sits underneath it. Play an Em triad
while the bass holds an A, at a point in a song where the harmony is A7. The
result is neither an Em chord nor a clash. Against the A, the triad's notes
are heard as `5 b7 9`, and the whole thing sounds like an A9. I will call the
chord established by the bass and the musical context the base chord, and the
triad played on top of it an overlay.

Notice what that Em triad lacks: the `1` and `3` of the A7 it is coloring. A
pianist can hold a chord's essential tones in the left hand and put a triad on
top with the right. A guitarist playing a three-string triad usually cannot,
so the base chord has to come from somewhere else: a bass player, your own
thumb on an open string, or simply what the listener has just heard. That
turns out to be enough.

Jazz teaching covers related ground under the name upper-structure triads, but
its attention goes mostly to dominant chords on their way to resolving and to
the altered, outside sounds that suit them. My scope is tamer and, I think,
more broadly useful: static harmony (a chord that lasts a bar or more, like
the I chord of a blues or a one-chord vamp), inside colors, and three base
chords: major, minor, and dominant 7.

Even that scope is a large space: three base chords, four triad qualities, and
twelve possible roots make 144 combinations. The Triads Reference Page lists
them all, with a verdict on each. The test is whether the overlay embellishes
the base chord without changing it, so that you could either sit on the sound
or pass through it. Most combinations fail, and for a small number of reasons:

  - A note a half step above a chord tone clashes: a `b9` above the root, a
    `b13` above the `5`, an `11` above a major `3`. The same pair of notes is
    much milder the other way around, with the chord tone on top.

  - The `11` pushes out the `3`. Over a major or dominant chord, an `11` by
    itself makes a sus chord, which can be fine. But combined with the root it
    spells the IV chord, and combined with the `7` it spells the V7 of the
    base chord.

  - An overlay that spells a familiar chord of the key is heard as a chord
    change, not as a color. A D triad over an A bass does not decorate an A
    chord; it is a D chord.

    [link: reference page, overlay tables and the rules behind them]

That last point leads to the main finding. Major triads make assertive
overlays: they tend to take over and announce a new chord. Minor triads blend
in. For each base chord, the most useful overlays are a small family of minor
triads, all drawn from the mode that fits the chord. The table gives the root
of each minor triad relative to the base chord's root, with examples over an A
bass.

| Base chord | Mode       | Minor triads on | In A        | Spice         |
| ---------- | ---------- | --------------- | ----------- | ------------- |
| maj        | Ionian     | `2`, `3`, `6`   | Bm C#m F#m  | `7` (G#m)     |
| dom7       | Mixolydian | `2`, `5`, `6`   | Bm Em F#m   | `1` (Am)      |
| min        | Dorian     | `1`, `2`, `5`   | Am Bm Em    | .             |

The families for major and dominant differ in one member, and the reason is
the 7th. The minor triad on `3` contains the major `7`, which suits a major
chord and contradicts a dominant one. The minor triad on `5` contains the
`b7`, so it does the reverse. The spice column holds overlays that are usable
but less neutral: over major, the minor triad on `7` adds a Lydian `#11`; over
dominant, the minor triad on the root supplies the `#9` of a 7#9 chord. In the
minor family, the triad on `1` is the base chord itself, included as the home
shape that the others move away from.

Two examples show how this plays out. In a blues in A, the Em and F#m triads
over the A7 chord produce an A9 and an A13. On any string set the two are the
same shape, two frets apart, and sliding between them is a staple of blues
rhythm playing. Over an Am vamp, moving between the Am and Bm triads gives the
characteristic Dorian sound, with the Bm supplying the `9`, `11`, and `13`.

The practical way to learn the overlays follows from those examples. Do not
treat them as 144 facts, or even as a list of chord names. Learn each family
as a batch of nearby shapes located around a bass root you already know. The
members of a family are often only a fret or two apart, and frequently they
share a shape.

    [diag: fretwork overlays 5 6 1 2 --sets 1, minor triads over a dom7
    chord, string set 3-2-1]

    [link: reference page, overlay families: every family on every string
    set]

A few major triads are worth knowing as individual cases. Over a major chord,
the major triad on `5` makes a maj9 and the one on `2` gives a bright Lydian
sound (`9 #11 13`). Over a dominant chord, the major triads on `2` and `b3`
sit one fret apart and yield a 13#11 and a 7#9.

All of these verdicts come with caveats. They depend on how the notes are
voiced, on whether the overlay is held or just passed through, and on the
song. A 7#9 is the home chord of "Purple Haze"; in a different blues the same
notes are an outside color to be touched and left.

The space of useful overlays is small: about 25 of the 144 combinations, and
experienced players will recognize many of them as moves they already make.
The value of seeing them as overlays is that it offers a shortcut. You do not
need new grips to play a 9, 13, maj7, or min6/9 chord. A few triads you
already know, placed over the right bass note, give each base chord a palette
of colors.

## Overlaying triads

The neighborhoods in the previous section reached new chords by moving one
note of a triad. Overlays reach them another way. Music is always played in a
harmonic context: the chord of the moment, established by the bass, the band,
or the song. Play an ordinary triad (major, minor, diminished, or augmented)
in that context, and the listener can hear its notes relative to the
prevailing harmony — creating, or at least implying, a variant of the
underlying chord.

To illustrate, consider a blues sitting on a I chord of A7. The base chord is
a dom7. Within that context, a first-inversion Em triad consists of the open
strings on the first string set: `G`, `B`, `E`. Relative to the A7, those
notes are `b7`, `9`, and `5`, implying an A9. Slide the same shape up two
frets for an F#m triad, which has `1`, `3`, `13` and implies either an A13 or
an A6 (the former if `b7` is active at the moment).

    [diag: fretwork overlays 5 6 --key A --base dom7 --sets 1 --invs 1
    --nfrets 5, title "Em and F#m over A7". Needs fretwork change: for
    overlays, --invs should select the overlay triad's own inversion.]

Now recall the inversion process from earlier. If first-inversion Em and F#m
work over A7, so do the other inversions. Because each pair of chords is
two frets apart, they are easy to learn together and very practical to use
in various combinations to spice up and add movement to an A7 harmony.

    [diag: fretwork overlays 5 6 --key A --base dom7 --sets 1, title "Em and
    F#m over A7, string set 3-2-1"]

    [footnote: credit David Hamburger with teaching me this useful blues move.
    That example played a big part in pushing me to think about this topic
    more systematically.]

Two other minor triads also work over A7 — Am and Bm, two frets apart. These
chords push the tensions bit farther and require judicious use: Bm has `9`,
`11`, and `13`, which can imply A13sus4; and Am simply adds `#9`, for an A7#9.

    [links: reference page, minor triads over a dom7 chord, all string sets]

## Overlaying triads -- NOTES

Framing decisions:

- Mechanism: we play music in a harmonic context (the base chord) and layer
  ordinary triads (maj, min, dim, aug) into it to form or imply chord
  variants. The overlay need not be in the upper voices, and nothing is
  static while something else moves.

- Naming: labels name the harmony the context implies (consistent with the
  ref page spelling policy), but acknowledge real ambiguity where it matters
  (F#m over A7: A13 if the b7 is active, otherwise A6).

- Concreteness: introduce via a specific key (A) and specific shapes. Use
  note-name triads (Em, F#m), chord tones in backticks, no Roman numerals.

- Scope: the essay focuses on minor triads over a dom7. Everything else
  (other families, other triad qualities, major-triad singles) gets a
  high-level mention plus links to the ref page. Rules for the verdicts live
  only on the ref page; the essay gives the gist of the effort.

Section plan:

1. Opener: the overlay concept. Drafted.

2. Hook, phase 1: first-inversion Em (xxx000) and F#m (xxx222) over A7;
   A9 and A13/A6. Drafted. Diagram needs the fretwork --invs fix.

3. Hook, phase 2: every inversion works; Em/F#m pairs two frets apart on
   string set 3-2-1. Drafted. Footnote crediting David Hamburger.

4. Hook, phase 3: Am and Bm also work over A7 (7#9, 13sus4), with more
   tension and needing judgment. Drafted. Ends with a link to the ref page
   necks for the dom-min family (every string set). Tables not offered yet.

5. Why minor triads are effective overlays. Placed before item 6 so the
   other families read as a pattern, not a list. Content: TBD.

6. Guide to the full reference material. Give the reader only what is
   needed to understand the links; delegate details to the ref page text.
   - Dimensions: base chord x overlay quality x overlay root = 144
     combinations.
   - Notation: the tables give the overlay root relative to the base
     chord's root (`2`, `b3`, etc.). The essay has used note names so far,
     so this notation must be introduced here.
   - What each resource holds: family necks (each family, every string
     set) vs tables (every combination, with notable ones marked).
   - Rules: one hand-wave sentence only. Each combination was checked
     against a test (colors the base chord without changing it), a few
     calls were made by ear, and verdicts depend on voicing, held vs
     passing, and the song.

No closing paragraph unless something emerges that is not a recap. The
next section (Musical applications) carries the reader forward.

Housekeeping:

- Delete previous drafts A and B and the OLD NOTES when no longer needed.
- fretwork: for overlays, --invs should select the overlay triad's own
  inversion.
- Ref page: create the family necks (dom-min first; then maj-min, min-min)
  under the empty headings in the Overlay families section.

## Overlaying triads -- OLD NOTES

- Concept: a triad played over a bass note; the base chord (maj, min, dom7)
  is carried by the bass and context, even when the triad omits its tones.
  A guitarist's setting, unlike the piano's shell-plus-triad.

- Relation to upper-structure triads: jazz teaching is dom7-centric and
  mostly altered/outside. Our scope: static harmonies, inside colors, all
  three base chords.

- The universe: 3 bases x 4 qualities x 12 roots = 144 combos. Full tables on
  the reference page; most combos aren't useful.

- Criterion we settled on: the overlay embellishes the base chord without
  changing it, whether held or in passing. Rules are on the ref page; a few
  calls were made by ear.

- What drives the verdicts:
    - Half step above a chord tone (b9, b13, 11 over 3) clashes; the same
      notes inverted (4 below 3) are fine.
    - The 11 displaces the 3: alone it's sus; with the root it's IV; with
      the 7 it's the base chord's own V7.
    - An overlay that spells a familiar chord of the key becomes a chord
      change, not a color (IV over I; bIII, bVII, V over minor).

- Main finding: minor triads are the best overlays. Major triads tend to
  take over and sound like a new chord; minor triads blend in as color.

- Families: the mode's minor triads over the bass.
    - maj: ii iii vi (Ionian), plus vii as a Lydian spice.
    - dom7: ii v vi (Mixolydian), plus i (7#9) as spice.
    - min: (i) ii v (Dorian).
  iii and v trade places between maj and dom7, because of the 7th.

- Motivating examples: Vm and VIm over I7 (blues arranging); IIm over Im.

- Learning method: learn each family as a batch of nearby shapes around a
  known bass root; members are often 1-2 fret slides apart. Diagram: dom-min
  on string set 1; link to the ref page for every family and set.

- Worth a mention (major-triad singles): V over maj = maj9; II over maj =
  Lydian; II and bIII over dom7, one fret apart (13#11, 7#9).

- Caveats: verdicts depend on voicing, timing (held vs passing), and song
  (7#9 as home chord in Purple Haze vs. an outside color in a blues).

- Payoff: the useful space is small (about 25 of 144), and much of it is
  moves experienced players already know. The value is a shortcut: a few
  triads you already know give each base chord a palette of colors.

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

