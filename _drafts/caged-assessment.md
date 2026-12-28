---
title: "The CAGED system: an assessment"

excerpt: >

  TODO

---

<!-- TOC

  # TODO
  # Outline
    ## Opening
    ## CAGED defined
    ## CAGED assessed: the alternative
    ## CAGED assessed: shapes and skills
    ## CAGED assessed: the map
    ## CAGED assessed: teaching and talking
    ## Personal experience
    ## A more effective way to learn guitar
  # Essay material
    ## CAGED defined
      ### Typical framing
      ### Octaves are the driver of CAGED
    ## Critiques: listed
    ## Relatively weak critiques of CAGED
      ### CAGED is not well-specified
      ### CAGED shapes are unplayable and does not cover all strings
      ### CAGED covers only major chords and the major scale
      ### CAGED scale patterns are harder to memorize than 3NPS
    ## Stronger critiques of CAGED
      ### Less effective way to teach triads
      ### Awkward naming
      ### CAGED is a limiting organizational system for scales
      ### CAGED organization is a limiting organization system for arpeggios
      ### CAGED scale patterns are worse for speed
      ### CAGED does not teach inversion as a method/skill
      ### CAGED is guitar-specific
      ### CAGED teaching does not prioritize chord construction and chord tones
      ### CAGED leverages the familiar in a restrictive way
    ## Comparing systems: CAGED vs triads
      ### Both systems to use chord voicings to visualize the neck
      ### CAGED and triads: comparison table.
  # Research
    ## Guitar Player Magazine 1975: Blue Bear School
    ## Case study: Paul Davids
    ## Case study: Eddie Lang
    ## Case study: Hackett: history of CAGED
    ## Case study: Hackett: Why Is the CAGED System So Important?
    ## Case study: Keith Wyatt
    ## Case study: Justin Sandercoe: CAGED Shape Logic
    ## Case study: Dustin Hofsess
    ## Case study: Guthrie Trapp
    ## Case study: Chris Sherland: CAGED system pros and cons
    ## Case study: Molly Miller: CAGED system explained
    ## Case study: Pickup Music: Triads and CAGED
    ## Case study: Alex Farran: CAGED System Survival Guide
    ## Case study: Tommaso Zillio: CAGED scale system bad
    ## Case study: Tom Hess: CAGED hurts guitar playing
    ## Case study: Lindy Day: Why I Don't Teach the CAGED System

-->

# TODO

Create a workable outline.

fretwork script:
  - Create a proper test suite.
  - It could start from the usages in `inv diagrams triads`:
    - Not literally: the test suite materials should live elsewhere.
    - But those diagrams have been checked fairly closely and we strongly
      suspect they are true.
  - It should add other runs as well:
    - Spread triads: eg `sets 1 x x 3 5 x` revealed a bug recently.
    - Other keys.
    - Other command-line options.

# Outline

## Opening

CAGED is ubiquitous, the default next step after open chords.

A quick sketch of the usual framing.

Critiques exist online, but are very much in the minority:
  - CAGED shapes are unplayable.
  - CAGED covers only major chords or only the major scale.
  - Shredders complaint: CAGED is worse for speed, scales, arpeggios.
  - Hinders clear communication: guitar centric and awkward naming.
    - Probably should drop this point. The goal in intro is to gesture at the
      debates existence, not explore it.

Defenders are quick to reply and make various moves:
  - Dismissal: some defenders dismiss rather than engage, either as
    counter-assertions or as relativism ("CAGED worked for me").
  - Correction: CAGED is a visual map of the fretboard, so it includes all
    scales, triads, arpeggios, and so on. Davids: "Labels for things that
    already exist."
  - Expanation: CAGED *is* triads, octaves, etc.

The debate that does happen is mostly confused on both sides:
  - Critics attack the introductory story and various details.
  - Defenders widen the boundaries.

Both sides would do better to start from what the best teachers already say:
CAGED is a visual map, not a set of chords to play. That reading takes the
sting out of the most common critiques. It also sets a limit the defenders
often miss: a map organizes musical knowledge, but does not own it.

This post will assess the effectiveness of that map compared to an an obvious
alterantive: one that knits together a grid of simple chords shapes across the
fretboard -- triads.

## CAGED defined

What CAGED is:
  - The system's motivating narrative uses barred open chords, but that's just
    the teaching strategy.

  - The core content of CAGED are its octave-based regions:
    - Step through this carefully:
      - First prove to reader that there are 5 octave shapes (include diag).
      - Remind that these musical facts (the octaves) exist indep of any
        organizing scheme that one might apply.
      - Then say that the CAGED maj shapes fit those octaves.
    - Each region is named based on the the major chord in open position that
      aligns with that region's octave shape (for the chord root).

  - This octave-based regional scheme can then organize other musical
    knowledge:
    - Scales: 5 scale patterns, wrapped in positional fashion around each
      region's octave shape.
    - Triads can be found in the big CAGED chord shapes.
    - Ditto for arpreggios, other chord types, and so forth.
    - Include the diagrams here.
      - It expresses CAGED in its strongest form.
      - As a visual map.
      - And it illustrates how the system creates a map to which other music
        facts can be attached.
    - Footnote: credit Pickup Music, with link, for inspiring the design of
      our diagram.

{%
    include figure
    image_path="/assets/images/caged/caged-regions-c.svg"
    alt="CAGED system in C: regions"
%}

{%
    include figure
    image_path="/assets/images/caged/caged-necks-c.svg"
    alt="CAGED system in C: necks"
%}

  - Under this visual-map reading, common critiques lose their force:
    - They do not become entirely irrelevant, but they cannot be fatal.

    - Critique 1: CAGED is limited to major chords or major shapes:
      - Other chords and scales can be organized around octave-based regions.
      - Similar root-oriented diagrams can be generated for other chords (eg
        minor) and for other scales.

    - Critique 2: CAGED shapes do not cover all 6 strings.
      - Granted, typical C, A, and D open chords do not use all 6 strings.
      - But the CAGED octave-based regions are the core principle.
      - They can span all 6 strings when it comes to attaching the rest of
        music theory -- eg the major scale in our diagrams.

    - Critique 3: full CAGED shapes are not playable chords:
      - Granted and fully admitted by good teachers who emphasize from the
        outset that shapes are for organization/visualization and that one
        should find the usable subsets.
      - The literal playability of the full CAGED chord shapes is not the
        system's purposes.

Notice what CAGED is not:
  - The music theory being organized in those regions is not part of CAGED.
  - Octaves, triads, scales, arpeggios exist independely of CAGED.
  - CAGED can organize them.
  - But it cannot claim ownership.
  - This reading of CAGED keeps the system well defined and bounded.

## CAGED assessed: the alternative

If CAGED is a visual map, is it a good one?
  - Compared to what?

  - Compared to nothing -- ie, no system for organizing the fretboard at all
    - CAGED is tremendous.
    - Evidence: cite Wyatt and his experience at GIT.

  - But CAGED is not the only option:
    - There are other ways to organize the fretboard.

Triads are suitable alternative:
  - If we pretend to be in the content game, we can call it the Triad System™.

  - Like CAGED we begin with some major chord shapes.
    - Specifically, the close major triads.

  - And those shapes have two primary organizations:
    - Not organized positionally by octaves like CAGED shapes.
    - Rather they are organized:
      - Horizontally: 3 inversion on each string set.
      - Vertically: in stacks:
        - Overlapping close triads covering all 6 strings.
        - These stacks organize the neck into 3 diagonal neck regions.

Collectively, the chord shapes create visual map:
  - The full network of close triads spans the full neck.
  - This network can be viewed as a map.
  - The map provides reference points, reliative to which other parts of music
    theory can be expressed.
    - Octaves.
    - Arpeggios.
    - Scales.
    - Etc.

So the CAGED system and the Triad System are structurally similar:
  - Similar goals for students:
    - Get them unstuck from open position.
    - Teach multiple ways to voice chords across the entire neck.
    - By extension, do the same for arpeggios, solos, etc.
  - Similar strategy to get there.
    - From chord shapes to a visual map of the neck.

## CAGED assessed: shapes and skills

Modular versus monolithic.
  - Both systems start with major chords.
  - Triads are minimalistic: 3 note chords.
  - CAGED shapes and their octave-based regions are large 6-string structures.

A dozen playable voicings:
  - The core units of the Triad System are a practical, playable chord voicings.
  - Teaching those shapes is foundational to the system -- practically step 1.

A handful of containers:
  - CAGED structures vary in their practicality: some playable, some barely.
  - If CAGED is mainly intended as a visual/organizational system,
    non-playability of its core entities is not fatal.
  - But the difference is nonethless relevant in an assessment:
    - A CAGED education can eventually arrive at the highly practialy triad
      voicings:
      - This is done by decomposing the containers into triads or small triad
        stacks (eg, the C-form played on the inner 4 strings).
    - But the information necessarily comes later, and with less pedagogical
      prioritization.
      - The good CAGED lessons always reach triads in some fashion.
      - But most CAGED material (the medium and low quality stuff) never gets
        there.
      - Even a poor triad lesson lacks that problem.

Chord construction as a skill:
  - A triad lesson teaches chord construction and chord tones directly:
    - The triad is defined as 1 + 3 + 5.
    - It's tough to imagine even a bad triad lesson omitting that.
  - Of course, good CAGED lesson should do the same:
    - Namely, point out that all of the fretted notes in a CAGED shape are the
      same three notes or chord tones.
  - Again, the distinction is relevant for assessment:
    - It's the difference between teaching a core piece of knowledge upfront
      and with emphasis (how to build a major chord).
    - Verses teaching the fact that you can convert known open chords into
      moveable voicings that can be played across the neck.
      - Under the CAGED teaching strategy, chord tones and chord construction
        can be, and frequently are, deferred and/or de-emphasized.

Inversion as a skill:
  - A triad lesson teaches chord inversion as as skill.
    - Typical lesson starts with a root position major triad: `1 3 5`.
    - And the second step is usually to find the other two inversions on the
      same string set.

  - A CAGED education omits inversion as a concept:
    - The shapes themselves are not inversions of each other.
    - Inversion is not required to teach CAGED and the subject is rarely
      mentioned in CAGED lessons, even good ones that I focused my research
      on.

  - That difference is a real point of contrast between the two systems:
    - In a triads system inversion is a general tool in the student's kit.
      - Any chord can be inverted, not just triads.
      - Triad lessons vary in how strongly they emphasize that general point.
      - Nonetheless, inversion as a method is ubiquitous in triad teaching.
    - And no nobody disputes the value of understanding and using inversion in
      an ongoing musical education.

Chord alteration as a skill.
  - A triad lesson moves to the other qualities by moving one chord tone:
    - Minor: lower the 3rd.
    - Diminished: lower the 3rd and 5th.
    - Augmented: raise the 5th.
    - The teaching emphasizes a chord's voices and the ability to move them.

  - The technique works across the board in a consistent manner:
    - Every major triad can be modified simply to create the other 3 qualities.
      - Every major has a min, dim and aug counterpart nearby.
    - And the resulting voicings are all playable.

  - CAGED can do the same:
    - Good lessons alter the shapes (Sandercoe: "modify in the usual ways").
    - But the big shapes take alteration poorly:
      - Some become harder to play, or fall apart.
      - The workable versions tend to be the small pieces inside the shapes.
      - In effect, the more a CAGED lesson directly addresses other chord
        qualities, the more the pedagogy looks like the Triad System.

## CAGED assessed: the map

Same notes, different maps.
  - The comparison so far has focused on each system's shapes and skills taught.
  - Now we turn to how the systems organize the shapes into a neck-spanning map.

  - First note that both system are necessarily built from the same elementary
    particles:
    - Triads and CAGED all rely on the same `1 3 5` covering the fretboard.
    - Inside a diagram of triad stacks, for example, one can also see every
      CAGED form.
      - `fretwork sets 1 3 5 1 3 5`.
      - Indeed, some CAGED teachers (Sandercoe) introduce the CAGED method
        (barring open chords) by first having the student find and write all
        of the notes in an F chord across the neck.

  - So neither system covers chord tone the other lacks.
    - Coverage cannot settle the comparison.
    - Nor can claims that one system contains the other.

  - The difference lies in how each organizes those notes into units:
    - That is, the organizing concepts laid on top of the same facts.
    - The question becomes: which cut makes the better map?
    - We can assess that across various type of musical knowledge: triads,
      arpeggios, scales, and modes.

CAGED is not a principled way to organzie triads:

  - This point of comparison might seem unfair:
    - Of course a Triad System will seem better for triads.

  - But CAGED defenders insist that CAGED can fully encompass the triads.

  - Granted, a good CAGED lesson can teach the student all 12 major triad
    voicings.

  - But the triad procedure in CAGED is indirect:
    - The student is shown or finds the triads inside the larger structures.

  - And the CAGED organizational scheme is poorly suited to triads:
    - The most coherent/consistent triad scheme organizes them by string set
      (horizontally) and by stacks (diagonally).
    - The triads within the CAGED forms have no strong rhyme or reason.
      - They are found, not derived in a principled way that aligns well with
        triads.

  - The CAGED forms are less well suited for triads because the forms
    themselves are not fully triadic:
    - The structures consist of a mix of triads and 3-string power chords.

  - Sherland's line:
    - CAGED is good for getting players "on the bus," but "not a holistic
      system."
    - Triads are more fundmental and more systematic.

Arpeggios: modular beats monolithic, part 2:

  - The CAGED model for arpeggios is similar to that for triads:

    - CAGED starts with octave-based regions.
    - Within them, the student is shown or finds the arpeggios.
    - Start big, find small.
    - Plenty of useful arpeggio pattens exist within the CAGED regions.
    - So the critique is not that the system offers no values.

  - But there are others ways to approach the topic:

    - As one example, consider Paul Gilbert's argpeggios:
      - These are defined by rule: 2NPS.
      - Their advantages come from their regularity:
        - Simple algo.
        - It can be applied to many qualitis.
        - The regularity aligns well with picking mechanics.
      - The physical orientation of these patterns tends to be diagonal,
        necessarily spanning multiple CAGED regions.

    - A CAGED defender would insist that crossing region boundaries is fine.
      - That's true, of course.

  - My understanding is that guitar players who focus intently on the most
    efficient ways to play arpeggios -- shredders like Gilbert, Hess, and
    Zillio being one type of example -- tend to favor teaching arpeggios in
    the same modular, bottom-up way that distinguished triad teaching from
    that of the CAGED system.
    - Teach the student how to play 1-octave and 2-octave argpeggios for chord
      qualities of importance.
    - If the student learns those patterns, they can play them anywhere on the
      neck.
    - Granted, some of the patterns will fit fully within a CAGED scale
      pattern; others will span across multiple.
    - But the pedagogy advantage is in its modular-first oriention:
      - Small units are more flexible, not bound up with larger constructs.

CAGED well suited to positional scales:
  - The root-centric organization of CAGED fits the goal of scales that are
    arranged to sit as close to one position as position.
  - The needs of the scale and the scheme are well aligned.
  - When you do that, you end up with scale patterns that contain a mixture of
    3NPS and 2NPS.
  - There is no denying the practicality of such patterns and that many
    execellent guitar players use them heavily and effectively.

CAGED aligns very well with pentatonic scales.
  - Zillio grants that CAGED scale are useful and an effective learning bridge
    when teaching beginners pentanic scales.
  - The key is the alignment on periodicity:
    - 5 octave shapes.
    - 5 notes in pentatonic scales.

Positional scales are not optimal for technical playing:
  - Here the focus in on styles combining speed and smooth legato are at a
    premium.
  - Experts in that areas -- shredders link Hess and Zillio -- argue
    convincingly that the irregularity of positional scale patterns (3NPS +
    2NPS) comes with costs.
  - A 3NPS model allows the player to re-use the same mechanics:
    - Alternating picking:
      - Ascend any 3NPS scale via: DUD-UDU picking combinations on each pair
        of adjacent strings.
      - Descned via the reverse.
    - Economy picking:
      - Ascend any 3NPS scale via DUD on each string.
      - Or descend via UDU.

3NPS might have some advantages for learning modes:
  - 3NPS has the virtue of having a scale pattern for each scale tone, and
    thus for each mode of the scale.
  - Pattern-per-mode arrangement means that the student gets a clear-cut
    view of the overall structure of each mode.

3NPS scales are probably not easier to memorize than CAGED scales:
  - 3NPS advocates often claim the scales are eaiser to memorize:
    - Granted the rule simplicity and the regularity has some
      teaching/learning value.
  - But memorizing the CAGED and 3NPS patterns -- something I have done --
    strikes me as generally the same kind of problem either both system:
    - You must memorize the repeating cycle of whole or half steps.
    - And notice that the two cycles have a lot in common: this table
      arranges the steps to highlight that commonality.

          Scales | Whole/half steps
          ----------------------------
          CAGED  | hW hW Wh Wh W
          3NPS   | hW hW Wh Wh WW WW WW

  - Indeed, if you learn one system, adding the second is quite a small step.

Claims about average solo quality under either system: not proved.
  - Hess and Zillio assert that CAGED scale patterns lead to similar solos
    because they are position bound -- perhaps even with less "emotion".
  - And some CAGED advocates say the CAGED patterns allow musicians to focus
    better on chord tones and melody.
  - Neither is credible as least as it applies to advanced guitar players:
    - It is easy to find many examples of incredible solos that draw heavily
      on positional scales and/or 3NPS scales.
  - Whether one system or the other leads, on average, to worse soloing (or
    slower learning progress) among beginners and intermediate players is an
    open question. I am skeptical of strong claims either way, but will return
    to this topic when discussing my personal experience.

Scorecard.

  - Step back from the item-by-item analysis to the overall picture: if
    both systems are maps to which music theory can be attached, how well
    does each map handle each kind of knowledge?

    - The judge in this bout is not neutral, but as you'll see I do award some
      round to CAGED.
    
    - For this comparison remember:
      - Neither system owns the material, both maps begin with a network of `1
        3 5` covering the fretboard, and both can attach other musical
        information to that map.
      - So the verdicts focus on fit and emphasis, not coverage.

    - The rounds fall into two groups: positional knowledge and chord
      knowledge.

  - Positional knowledge:
    - CAGED emphasizes positions and handles such knowledge well, so it is not
      surprising that it has some advantages here.
    - Root octave shapes:
      - Triads emphasize roots and positional root shapes are obvious in the
        network of triads, but CAGED is strongly oriented around them.
    - Pentatonic scales:
      - 5 octave shapes and 5 note scales are very well aligned.
    - Positional major scales:
      - Similar verdict here.
      - The real rival here is 3NPS, not triads.
      - For triads, all of these positional scales are necessarily add-on
        knowedge -- easy add-ons, I would argue, but an honest assessment must
        recognize the things CAGED does well.

  - Chord knowledge:
    - Here are are talking about topics such as the following:
      - Triads.
      - Chord tones and intervals.
      - Arpeggios.
      - Creating other chord qualities and types.
    - On all of those fronts, triads offers a more coherent, systematic,
      flexible, and modular way of organizing the material.

    - That verdict is ironic:
      - CAGED's teaching narrative and its naming scheme are built on chord
        shapes, yet chord knowledge is where its map is weaker.

  - One might be tempted to declare a tie, with each system having its pros
    and cons.
    - But I do not see the edge for CAGED on positional knowledge and the edge
      for triads on chord knowledge as equal.
    - If you have a strong foundation in triads and chord construction, adding
      the positional material seems both natural and coherent --
      straightforward add-on knowledge.
    - The reverse journey -- starting from CAGED and adding the chord material
      to it -- seems a bit less like additions to the prior system and more
      like recognizing that you might have been better served by beginning
      with a well-conceive chord-centered system in the first place.

Tale of the tape, I: positional knowledge:

  - If we assess the two systems for a visual map of the fretboard, CAGED vs
    triads, in their ability to organized various components of musical
    theory, what verdicts do we reach.

  - Remember:
    - Neither system owns this material.
    - And both can incorporate it -- in other words, attach it to the map
      created via its organizations of `1 3 5` across the fretboard.

  - Not surprisingly, CAGED has some modest advantages in organizing music
    theory elements that are positional in nature.

    - Root octaves.
      - Both systems emphasize roots and know where they are.
      - The distinction:
        - CAGED strongly emphasizes the root shapes in a position.
        - Triad do not, even though the positional root shapes are nonetheless
          quite evident within the network of triads.
      - Verdict:
        - Stronger emphasis for CAGED.
        - But I would not place to much value on this advantage.
        - Adding root-shape study to a triad education is a trivially simple add-on.

    - Positional scale patterns: pentatonic
      - If CAGED is well optimized for anything it's this.
      - 5 root octave shapes and 5-note scales align well.

    - Positional scale patterns: major scale
      - Because CAGED is positional in its core orientation, it handles these
        patterns well:
        - The fit is less than ideal for 7-note scale than 5-note, both for
          fast/technical playing and for helping students visualize modes.
        - But neither of those aspects are ones for which the triad system
          offers a compellingly better approach.

      - The triads visualization system can easily attach these patterns to
        its visual map, but the system does not emphasize positions.
      - Within a triad-centered scheme, these patterns -- like the octave
        shapes -- would be a kind of add-on knowledge: easy enough to do, but
        not something for which the visualization system is highly tuned.

Tale of the tape, part 2: chord knowledge:

  - Here lies a real irony:
    - Both for each teaching narrative (barring open chords) and its naming
      scheme, CAGED emphasizes chord shapes.
    - But these are the parts of music theory that CAGED handles much less
      well than the triad system.

  - Triads:
    - The triad system is thoroughly optimized for this.
    - For CAGED, triads are add-on knowledge:
      - The student finds the triads within the large CAGED regions.
      - And those regions do not provide a coherent ways of organizing or
        grouping those triads.
      - Triads are less emphasized and more ad hoc in CAGED.

  - Chord tones and intervals:
    - The triad system emphasizes it more immediately and directly.
    - But both systems can incorporate this knowledge reasonably well.

  - Other chord qualities and types:
    - The large CAGED shapes take alternations and embellishments less well,
      less systematically, and with less focus that the triad system.
    - Again, small advantage to the triad system.

  - Arpeggios.
    - The modularity of triads aligns better with learning arpeggios in the
      same modular fashion.
    - Every triad can become the basis for learning arpeggios patterns around
      it.

## CAGED assessed: teaching and talking

CAGED terminology is awkward, insular, and unnecessary.

  - Referring to chord voicings in CAGED is a mess:
    - "A-shaped E chord".
    - Dual chord-letters at every point, one for the shape and one for the
      chord itself.

  - Both teachers and students trip over the terminology:
    - And at least some students are confused by the two letters.
    - Evidence: Trapp video.
    - Evidence: Trapp as markdown quote.

  - If CAGED terminology is awkward among guitarists, it is a non-starter with
    other musicians.
    - For example, Trapp resolves the naming awkwardness by escaping to I, IV
      and V -- core music theory, not CAGED.

  - All of that awkwardness for names that are not badly needed:
    - Referring to chord voicings via position/fret works reasonably well.
    - And it avoids the two-letter mental and verbal juggling.

The limited aspirations of CAGED.
  - For a beginner who knows some chords in open position, CAGED delivers ways
    to play the same chords in other positions.
  - And those octave-based positions become the visual map to which other
    music theory can be attched.
  - The benefits are real, but the teaching does not alter the student's core
    conceptions very much: the student has more of the same.

Triads aim higher.
  - If the CAGED strategy is to make the familiar the framework, the triads
    strategy directly teaches the new.

  - Like CAGED, the triad system creates a grid of `1 3 5` across the neck.
  - And it can serve as a visual map for other knoweldge.

  - But the triad system also directly teaches new concepts/skill:
      - Chord tones.
      - Chord construction.
      - Inversion.
      - Voice movement/alteration.

  - In addition, if offer a new organizational orientation:
    - The triads stacks remain positional -- albeit with a diagonal tilt.
    - But the string sets offer a horizontal way to view the map.
    - Yes, those same triads on string sets can be found in the CAGED map, but
      the teaching does not highlight this new element right out of the gate
      the way triads lessons do.
    - This new orientation pushes against the familiar:
      - Student still has positional thinking: the guitar has that bias.
      - But the idea of moving along adjacent string groups becomes a new way
        of thinking about the instrument.

## Personal experience

I was trained on CAGED.

  - My early exposures to the scales (1980s and 1990s):
    - Richard Daniels: "The heavy guitar bible": minor and major pentatonic.
    - Don Latarski: "Practical theory for guitar": major scale, modes, etc.
    - A local guitar teacher: major scale and modes.

    - All taught the scale patterns organized by 5 octave-based regions.
    - None used the CAGED terminology, but they adopted its fretboard
      organization.

  - Later, as YouTube grew, I saw many teachers -- Justin Sandercoe being a
    prominent example -- describing those same patterns and explicitly using
    CAGED terminology.

CAGED beats no system and provides more positions.

  - Like Wyatt, I found CAGED organization valuable compared to nothing.
  - My experience mimicked his.
    - No system at all. Sort of stuck in open position.
    - Taught pentatonic scales and later major scale, organized positionally by
      octaves.
    - Much later, learned about CAGED.
  - All of that got me out of open position.
  - A big improvement.

But it left me stuck in more places.

  - Prior to learning triads, I was:
    - Fluent in the root octave regions.
    - Moderately fluent with octave-based scale patterns:
      - pentatonic: maj and min.
      - major scale and the common modes.

  - But my playing tended to be quite positional.
    - In some regions (espec E-form) I was pretty comfortable.
    - Less so in other regions.
    - And my fluency with region-crossing ideas was quite limited -- not zero,
      but not super fluent.

  - And my fretboard mental map was mainly octave based:
    - So CAGED-ish even though a lto of my learning journey arrived at
      octave-centric organization without any CAGED lingo.

And 3NPS was not a game changer.

  - Most of my guitar education and thinking revolved around octave regions.
  - But I also knew about 3NPS scale patterns.
  - And I achieved a basic level of fluency with them:
    - I knew rule and the patterns.
    - I could play through the scales.

  - Granted, I was not pursuing speed or shredding so I did not invest heavily
    in 3NPS. But I did learn the material and the impact was minimal:
    - I did not notice a big jump in fretboard visualization fluency.
    - My playing did not become more fluid.
    - It remained largely positional.

  - That result makes sense: take a close look at the 3NPS patterns:
    - They break from the positional orientation of CAGED only modestly.
    - [include a diagram].
    - Yes, they do cross CAGED regional lines.
    - But only at specific spots.
    - They still look quite positional -- albeit with a slight lean.

Studying triads had an immediate, palpable impact.

  - If someone trained on positional fretboard organization gained little from
    a basic education in 3NPS, the contrast with my experience from a basic
    education in triads is striking.

  - The fretboard opened up a lot.
  - I felt much freer on the instrument.
  - More flexibility and dynamism on the instrument.
  - I found myself changing positions much more often.
    - I was able (knew how) to do so more fluidity.
    - I had more, and better, ideas for doing so.
    - I began to search more actively for even more of those ideas.

Breaking out of boxes.

  - CAGED critics like Hess and Zillio assert that CAGED training, unlike
    their prefered 3NPS system, makes guitar players stick to their positional
    boxes, making their solos sound similar, uninspired, or even emotionless.
    - I don't buy that.
    - There are too many examples of great guitar playing in a positional vein

  - But I do think those critics are on the right line of thinking:
    - In my experience, the first breakthrough was getting unstuck from one
      position: open.
    - The second was getting unstuck from the octave positions themselves.

  - But to the extent that the teaching favored by Hess and Zillio help to
    make that second breakthrough, I think it comes from something other than
    their favored 3NPS scale scheme.
    - Instead, I think it likely comes from the elements of their guitar
      teaching that has characteristics more like those found in triad
      instruction -- notably their teaching of arpeggios as generalized,
      discrete patterns.
    - The next few points will discuss those characteristics.

Modularity matters.
  - CAGED shapes are large structures.
  - So are typical scale patterns, both positional and 3NPS.
  - Yes you can play subsets.
  - But left to their own devices, few people study those subsets
    systematically.

  - Triad lesson do exactly that.
    - They are taught as small, moveable, modular units.
  - Once you learn them -- and the technique of inversion to convert a chord
    voicing to its siblings on the same strings -- your perspective changes.
    - You begin to explore other voicings.
    - You range more widely up and down the neck.
  - That is reinforced by the traits linked to modularity:
    - They are small and practical to play.
    - The simplicity of triads encourages greater use and thus fluency across
      the neck.

  - A virtuous cycle begins:
    - Know more easy voicing options.
    - Use them more.
    - With use, fluency grows.
    - The mental map fills in even more.
    - Rinse and repeat.

Quantity has a quality of its own.

  - CAGED provides 5 shapes or regions.
  - Triads provide 12 if we focus just on major.
  - 12 is much greater than 5.
  - And that quantity difference matters.
  
  - It means that the same chord lives in many places on the neck:
    - The ubiquity helps because it means that no matter where you play a
      triad voicing, the same chord is available nearby -- up and down on the
      same string set and on other sets.
      - There is a density of alternatives.

    - Those voices are both the same and different:
      - Same chord.
      - Different ordering of chord tones.
      - That creates musical options for movement and melody, even over a
        static harmony.

    - Those dynamics reinforce the virtuous cycle describe in the discussion
      of modularity: the bigger quantity of voicing options leads you to move
      more, explore more, and all of that, in turn, strengthens your visual
      map of the fretboard.

Mutability supports movement.

  - Further reinforcement of that cycle comes from another aspect of triad
    education.
  - Triad lessons treat voice movement as part of the core curriculum:
    - Minor triads ara taught as simple variants of major triads:
      - Just lower the 3 to a b3.
    - Ditto for dim and aug.

  - This idea of making other chords via tiny local adjustments ties into the
    quantity discussion.
    - Just as there are many ways to voice the current chord in a song,
      there are equally many practical ways to voice the
      upcoming chord, and the chord after that.
    - Many kinds of chord changes can be executive via tiny local adjustments.

  - For My understanding is that piano piano students are taught this way of
    changing chords very early:
    - The layout of their instrument certainly helps.
    - Large CAGED shapes do not do very much to foster than kind of thinking.
    - But triads absolutely do.

Horizontal breaks harder than diagonal.
  - In addition to modularity, quantity, and mutability, the other core trait
    delivered by triads is its distinctive physical orientation.
  - As noted a few times, the guitar is physically biased toward positional
    thinking and mechanics.
  - Diagonal structures like 3NPS scale patterns and triad stacks push against
    positional boundaries -- but only modestly.
  - Much more powerful in breaking free is the horizontal movement that triad
    education emphasizes are a primary topic:
    - The beginner is immediately give 3 triad inversions on every string set.
    - That opens up options to move.

My thinking does not rely heavily on CAGED terminology.

  - Of course, I know the shapes on an intuitive level.
    - As noted, much of my guitar learning focused on the root octave shapes
      and the positional scale patterns.

  - But my in-the-moment thinking/visualization while playing is not
    CAGED-centric.
    - In his high quality video teaching CAGED system, Paul Davids admits that
      that CAGED labels do not occupy his thinking while playing.
    - He knows the shapes more by their quality and their chord tones (notably
      where the roots are), not by their CAGED terminology (A-shape E chord,
      etc).
    - I am the same:
      - If asked, I can recite the labels.
      - But my in-the-moment thoughts strike me as more triadic in spirit than
        CAGED.

My fretboard visualization is centered first on triads.

  - In some sense, the way I currently think about the fretboard is still
    loosely positional.
  - But those positions are defined less by fret ranges and more by the
    neighborhoods surrounding the triad of the moment.

  - Also, even though I practiced scale patterns a lot in the past, I have not
    drilled them in a long time, and do not find myself thinking about them
    very often.

  - Instead, here are the main visualization components I observe in myself,
    approximately in priority order:

    - NOTE: these claims are impressionistic; it's difficult to know with
      certaintly how your own brain and hands work in real time.

    - String set 2 and its major/minor triads:
      - This is a primary navigational reference.
      - Relative to those triads, I can easily extend my reference points
        upward and downward (in pitch).
        - Upward to string 1: creating small triad stack on strings 1-4.
        - Downward to bass notes on strings 5 and 6.

    - Octave shapes:
      - A defender might claim that I'm using CAGED here.
      - But these octave shapes have been important for my fretboard
        navigation for a long time -- well before I ever heard of CAGED.
      - In any case, as noted elsewhere, CAGED cannot lay valid claim over
        octave shapes, which exist as music theory facts applicable to any
        visualization system.

## A more effective way to learn guitar

[Note: maybe stop using pheads for this final section.]

For many years I have been skeptical of CAGED:

  - When first exposed to it -- maybe somewhere in the late 1990s or, more
    likely, on YouTube some time after 2005 -- the system struck me as fine
    but fairly obvious.

  - I had long understood that chords could be barred, and the most commonly
    used bar chords (E-form and A-form) are obvious siblings of their
    open-position cousins. Guitar players of all kinds in the 1970s and
    1980s figured this out on their own without much trouble.

  - As CAGED lessons become more ubiquitous on the internet, and and some of
    its promises were hyped up, my skepticism grew. It all seemed overhyped.
    - I had long know about positional scale patterns without every knowing
      about CAGED.
    - Sure, it was maybe useful to have names for these chord forms, but the
      names themselves were awkward, so it wasn't a strong selling point.
    - And calling the whole thing a "system" struck me as a reach.

Then my view became openly negative:

  - After becoming fluent in triads and observing their effect to open up my
    playing and my visual map of the fretboard, my stance on CAGED shifted
    from mild skepticism about rhetoric to something more hostile.

  - My initial conception for this post was as a brutal takedown:
    - I assembled lots notes on the system's problems, the things that triads
      do better, and some of the absurdities one finds in CAGED teaching and
      the misconceieve debates over CAGED -- such as claims that CAGED *is*
      triads or octaves or whatever.

The view evolved with developing this post:

  - As my thinking and research on the topic evolved, I realized that a
    takedown was not warranted.

  - As discussed in the assessment above, I recognize that many common CAGED
    critiques do not hold up.
    - The visual-map interpretation is the fairest reading of the system.
    - And that system can, for example, incorporate many parts of music
      theory.

  - And I came to recognize that the CAGED map does do some useful things well
    -- mostly those things that are positional in nature (root octave shapes
    and pentatonic scale patterns, for example).

How to learn guitar:

  - So if a beginner asks me whether they should learn CAGED, my answer would
    be yes -- but not first. Here's what I would suggest instead.

  - Among their earliest lessons, teach guitar students chord construction,
    triads, and the related skills that come with triads (inversion, chord
    alteration).
      - This teaching necessarily involves a few basic concepts like intervals
        (needed for chord tones and chord construction).

  - A natural supplement to such knowledge of intervals/triads will be two
    things.
      - Octave and their shapes, since octaves are just intervals.
      - The open-position chords, which consist of triads, some chord-tone
        repeats, and some power-chord elements.
      - Adding this knowledge on the triad base is a small step.

  - Pentatonic scale patterns, organized by octaves.
    - Another logical step.
    - Give students melodically useful scale patterns.
    - Get them moving across the fretboard.
    - But that new material is still resting on the fundamentals of triad
      and chord construction emphasized at the outset.

  - Major scale patterns:
    - Teach students positional patterns first, since they will align with
      the positional pentatonic patterns.
    - But also have them learn 3NPS patterns as variations of the positional
      patterns.
    - In terms of memorizing the patterns, the two schemes have more
      similarities than differences.
    - Both schemes are useful.
    - Being able to transition back and forth between the two is useful, so
      learning both systems -- at least up to a basic level -- is
      worthwhile.
      - Whether to hone one or the other system to more advanced levels
        would vary by the student's ambitious and musical style.

The key takeaways from that proposed ordering:

  - Chord construction and triads come first.
    - Basic understanding of how to create chords.
    - Plus a large number of easy, practical ways to play all of them.

  - Positional knowledge gets added later:

    - Octave shapes and positional scales.
    - Their obviousness of these topics — against the triad background and
      the guitar's built-in positional layout — would prevent and need to
      talk about a "system" like CAGED and its awkward language.

  - And above all else, what does not come first are the full-grip (and
    needlessly difficult) open chords that are often shoved at beginners as
    Step 1.
    - That, however, is the topic for a future post -- one likelier to less
      balanced and more of a rant than this one.

# Essay material

## CAGED defined

### Typical framing

CAGED starts with what you know:
  - Five open major chords: C, A, G, E, D.
  - And demostrates how to move them up the neck via barring.

What this gives the student:
  - Ability to play any major chord in 5 positions on the neck.
  - No longer stuck in open postion.

The neck regions defined around those moveable major chords become
an organizational/visual means to attach the rest of music theory:

  - Those regions provides structure to students:
    - See Wyatt on GIT.
    - Breaks neck into usable chunks/regions [see Farran notes].

  - Octaves.
  - Scales.
  - Arpeggios.
  - Triads and stacks.
  - Etc.

### Octaves are the driver of CAGED

If CAGED is a visual map -- and organization of the whole fretboard -- its
core consists of the octave shapes.

  - Octave shapes drive the neck-region scheme:
    - 5 octave shapes => 5 CAGED regions.

  - The motivating narrative emphasizes barred open-position chords.
    - But those chords are not the drivers.
    - Octaves drive the organizing scheme.
    - The 5 open-chords are simply the ones that align with those octaves.
    - The 5 chords are one of many types of musical knowledge that can be
      attached to an octave-based system.

## Critiques: listed

Full list:

  - Poorly defined or loosely bounded
  - Rarely compared with alternative systems
  - Full barre shapes are unplayable
  - Doesn't cover all strings
  - Major chords and major scale only
  - Shapes get worse for other chord qualities
  - Scale patterns are harder to memorize than 3NPS
  - Worse for speed and picking mechanics
  - Five patterns for seven-note scales, so modes are harder to see
  - Doesn't extend to other scales
  - Weak for arpeggios, which pushes players toward scalar playing
  - Ties playing to vertical positions, so solos sound the same
  - Harder to improvise across the whole neck
  - Harder to play with emotion
  - Awkward naming
  - Gets in the way of talking with other musicians
  - Guitar-specific rather than general theory
  - A less effective way to teach triads
  - Teaches big shapes first and modular pieces second
  - Focuses on roots and neglects chord construction and chord tones
  - No inversion skill
  - Makes the familiar the framework rather than a stepping stone
  - CAGED regions are an unprincipled frame for triads.
  - No focus on voice movement.

## Relatively weak critiques of CAGED

### CAGED is not well-specified

Main conclusion:
  - This critique is common:
    - My early planning for the essay emphasized it.
    - Zillio: "Lots or people like 'the CAGED system', but each of them is
      rooting for something different."
  - After my research I would describe this as only partly true.

Core CAGED content is clearly specified:
  - Among good YouTube educators, core content is consistent and well defined.
  - The system provides a visual map for the fretboard:
    - It defines 5 regions.
    - Named by the major chord shapes in that region.
    - Organized around octave shapes.

But CAGED is not well bounded:
  - Here advocates vary in their claims.
  - The errors are mainly ones of expansiveness:
    - Often in response to critiques of CAGED, people will claim that the
      system includes (or even is) other music theory.

  - Examples of things claimed to be CAGED:
    - Octave shapes.

    - Triads.
      - Zillio mentions this example.
      - Comments on Sherland video: "CAGED is triads" is the defenders' escape
        hatch.

    - 3NPS.
      - I've never seen this claim, but Zillio says he has.

    - Zillio backs up his quote, for example, with some examples, and all of
      them fall under the expansiveness problem; none of his examples deal
      with core content of CAGED.

  - Other examples:
    - Hackett's history claims Lang, Barnes and Hendrix as precursors. That's
      the same expansiveness, applied backward in time.
    - Pickup Music promises that CAGED teaches traids, then never explains
      what CAGED adds to learning triads.
    - Davids calls CAGED "just a way to label things that already exist."
      - That's an example of a sensible proponent:
        - He is conceding CAGED is organizational in nature.
        - As such, it cannot lay claim to music theory that already exists.

### CAGED shapes are unplayable and does not cover all strings

Unplayability of the shapes is perhaps the most common critique:
  - My early thinking and analysis for this piece:
    - I spent a lot of time thinking about playability and string coverage for
      major chord and the other qualities.
    - One can bolster CAGED by using all 6 strings for the major shapes:
      - This works.
      - And the shapes are playable by intermediate guitarists.
    - With other qualities, playability and string-coverage worsen.

But the critiques are over-emphasized:
  - Among good CAGED educators:
    - The bar chord framing is merely an explanatory narrative.
    - The shapes are clearly meant as a visual map:
      - A way to organize the fretboard.
    - Playability issues are emphasized.
    - Teachers suggest several practical subsets.
  - Once one admits that the shapes are visualization aids, full string
    coverage is achieved (see the Pickup Music CAGED diagram, for example).

So unplayability is not fatal for CAGED:
  - But playability of a system's primary shapes is still a valid criterion
    for comparing two neck-visualization systems.
  - If an alternative system could help students visualize/organize the neck
    via highly playable shapes, that would be a plus factor.

### CAGED covers only major chords and the major scale

The logic here is similar to the unplayability issue:
  - If CAGED is a visualization system, it can include all chords.
  - And it can be a visual reference for all kinds of other music theory:
    - Chords of any kinds.
    - Scales of any kind.
  - So the major-only issue is not true in any strict sense.

That said, CAGED visualization is root-centric:
  - That means there are 5 vertically-oriented neck regions.
  - Some music theory components fit that really well: pentatonics.
  - But others fit much less well: see Zillio and Hess critiques of the CAGED
    scale system.
    - For example, if a scale has 7 notes -- and thus 7 modes -- it can be
      helpful to teach students 7 scale/mode patterns, each starting on one of
      the notes.

So the major-centric aspect of CAGED is not fatal, but it could be a factor
when comparing it to an alternative sytem for neck visualization.

### CAGED scale patterns are harder to memorize than 3NPS

Zillio and Hess emphasize this:

  - I am skeptical.

  - Under CAGED, you must learn the major scale by memorizing this repeating
    step-pattern: `hW hW Wh Wh W`.

  - Under 3NPS, you must learn this pattern: `WW WW WW hW hW Wh Wh`.

  - It's the same kind of memorizing either way. Also note that the two
    step-pattern have a lot of overlap. They differ only in `W` (the 2NPS
    moment in CAGED/octave patterns) vs `WW WW WW` (the 3NPS system).

## Stronger critiques of CAGED

### Less effective way to teach triads

When pushed, CAGED defenders insist that CAGED includes triads.

In a strict sense, that cannot be true:
  - Triads exist -- and can be taught -- without every referring to CAGED (or
    even to octave shapes, the driving organizational principle of CAGED).

  - Also, the CAGED shapes do not strictly follow triads:
    - The shapes are a mix of triad stacks and power chords.
    - The 1st inversion major triad on set 4 has no representation in the
      typical CAGED shapes (that omission can be remedied via a 6-string
      D-shape, but it is not a commonly-taught shape in CAGED).

But the visual-map interpretation of CAGED -- the most robust and useful
reading of the system -- can incorporate other music theory, including triads.

How triads are taught under CAGED:

  - Order of teaching:

    - CAGED system:
      - Learn big shapes first, even if impractical.
      - Small triads and partial stacks come second.
        - Partly as solution to the impracticality of full CAGED shapes.

    - Triad system:
      - Start small, modular, and practical.
      - Build up to larger things: stacks or even barred open chords.

  - Chord construction and chord tones:
    - They are fist-class citizens in a triads lesson.
    - In CAGED they are either skipped (root emphasis) or come later.

  - Orientation of the visualization/organiation system:

    - CAGED system:
      - Vertical regions.
      - Triads are found within them.
      - This reinforces the guitar's physical bias (nut & fets) favoring an
        organization based on vertical boundardies.
      - Octave regions are a *worse* way to organize triads, because there is
        nothing systematic about the regions within a triad context.
        - Rather, the organization system is decided in advance (vertical,
          positional, fret-based) and then the student is taught to find
          triads within each region.

    - Triad system:
      - Explicitly taught with two orientations:
        - Horizontally on string sets.
        - Diagonally on stacks.
      - Notice that this pushes against the instrument's vertical bias.
      - That might make in a better system for opening up the fretboard to a
        player currently bounded by one vertical region: open position.

Moving from major shapes to other chord qualities:

  - Triad education does this explicitly and well:
    - The student learns major triads.
    - Then minor triads are a simple and practical/doable variant on
      now-familiar knowledge.
    - Ditto for dim and aug.
    - And for other chord forms (eg triad neighborhoods).
    - The triad pedagogy explicitly emphasizes voice movement.

  - The CAGED system struggles with this using its large shapes:
    - Move voices have to be moved.
    - The shapes become even less practical for other qualities.
    - The escape hatch is to decompose the big shapes into their triad
      subsets.
      - In one sense, that's fine.
      - A visualization system can attach other music theory (eg triads).
      - But when comparing the efficacy of two visualization systems, the
        modularity/flexibility of the small triad shapes really shines when
        modifying major shapes to create other chords.

Other details:
  - Sherland's line: CAGED is good for getting players "on the bus," but "not
    a holistic system."
    - Triads are more fundmental and more systematic.

### Awkward naming

CAGED names its octave-based regions based on chord names:
  - Fretboard Logic: C-form, D-form, etc
  - Modern YouTube: C-shape, D-shape, etc.

Providing names is a useful thing a system/framework can do.
  - I think the naming by Bill Edwards (forms rather than shapes) is better.
  - A voicing is way to play a chord on specific strings/frets.
  - A "shape" kind of implies something similar, albeit a bit less strictly.
  - A "form", by constrast, suggests something more accurate: a grid or
    reference system. That is truer to the more robust framing of CAGED as a
    visualization system rather than as concrete full-bar chords shapes one
    might be expected to play frequently.
  - So if Edwards is the original framer of CAGED, the terminology has
    worsened as the system became ubiquitous.

In any case, the CAGED names are poor:

  - Key purpose of CAGED is to teach chord voicings up and down the neck.
  - But talking about such chords is awkward:
    - "A-shaped E chord".

  - Some users are confused by the naming:
    - They mix up the shape naming vs the chord naming.
    - See part-2 video in the Trapp case study.
    - Also see Davids: "I'm definitely not thinking E shape, C shape...", just "a major
      shape." The names aren't used in real time.

  - One could invent another naming scheme.

  - But naming chords by positional works pretty well and requires nothing new
    or awkard: "7th position E chord" or "E at the 7th fret".

  - So CAGED terminology is awkward to use in teaching and conversation among
    guitar players, and it invents labels for names that we do not badly need
    (since positional naming works pretty good already).

### CAGED is a limiting organizational system for scales

Because CAGED is octave-centric, it aligns well with some scales:

  - Zillio describes it as an effective bridge for pentatonic scales:
    - Pentatonics align well with octaves: 5 notes and 5 octave shapes.

But that alignment is less well suited to other scales:

  - Teaching a separate pattern for every note (and thus mode) in a scale does
    have some value:
    - If each pattern starts with the mode's root as the lowest note, that
      arrangement helps one to visualize the overall structure of the mode.

    - Both Hess and Zillio mention this.

### CAGED organization is a limiting organization system for arpeggios

Some critics say CAGED is terrible for arpeggios:

  - But those same critics (Hess and Zillio) do teach quite a few arpeggio
    patterns that fit within CAGED regions.

  - That said, there are other argpeggio strategies (eg Paul Gilbert's 2NPS
    argpeggios) that are diagonal and necessarily span multiple CAGED shapes.

    - A CAGED defender would reply that the CAGED visualization system does
      not forbid traversing multiple regions in a musical idea.
    - That's true, so this critique is not fatal/decisive for CAGED.

A more balanced assessment might focus on modularity:

  - CAGED starts with octave-based regions and then directs the student to
    find arpeggios with those regions -- and there are plenty.
    - This pedagogy starts big (an octave-based scale pattern) and finds
      smaller things inside of it.

  - Shredders like Hess and Zillio probably favor teaching arpeggios in a
    modular way:
    - Teach the student how to play 1-octave and 2-octave argpeggios for chord
      qualities of importance.
    - If the student learns those patterns, they can play them anywhere on the
      neck.
    - Some of the patterns will fit fully within a CAGED scale pattern; others
      will span across multiple.

    - The pedagogy advantage is in its modular-first oriention:
      - Small units are more flexible, not bound up with larger constructs.

  - This line of critique is very similar to the CAGED-vs-triads comparison:
    - CAGED starts big and finds triads inside the big things.
    - Triads teaches the modular entities first:
      - The fact that those small units also reside in the also-useful
        octave-based scale/chord regions is merely a supporting piece of
        knowledge.

### CAGED scale patterns are worse for speed

This critique is probably true to some extent:

  - Hess and Zillio emphasize it strongly, but their explanations are mostly
    assertions rather than explanations.

Regularity tends to favor speed:

  - The octave-centric scale patterns of CAGED have a mix of 2NPS and 3NPS.
    - That irregularity can work against developing the precise and repeated
      movements required for shredding.

  - A 3NPS model allows the player to re-use the same mechanics:

    - Alternating picking:
      - Ascend any 3NPS scale via: DUD-UDU picking combinations on each pair
        of adjacent strings.
      - Descned via the reverse.

    - Economy picking:
      - Ascend any 3NPS scale via DUD on each string.
      - Or descend via UDU.

### CAGED does not teach inversion as a method/skill

Inversion is a method that applies to any voicing:
  - Triads teach it directly.
  - And it is very useful.

  - CAGED offers nothing analogous.
    - It does provide an ordering sequence driven by octave shapes, and a
      naming for the sequence (CAGED).
    - But triads have an ordering too (among stacks).
    - Whereas inversion is a generalizable process/skill, shape/stack order is
      narrowly factual.

### CAGED is guitar-specific

CAGED is an explicitly guitar-centric system:
  - On one hand, that's fine: you are learning guitar, after all.

But that narrowness comes with consequences:
  - Hinders communication with other musicians:
    - Hess makes this point.

Triads, by constract, are universal:
  - Core music theory for nearly all musicians.

### CAGED teaching does not prioritize chord construction and chord tones

This makes sense:
  - The CAGED pedagogy starts with the familiar:
    - Known open-chord shapes.
  - So chord construction and tones are not needed at first.
  - In some lessons those topics never appear.
  - But in the better lessons, they do eventually crop up:
    - Especially when the shapes are broken down into smaller subsets.

  - A notable exception:
    - Sandercoe teaches CAGED by mapping F's chord tones across the neck
      first, so chord tones come first.
    - His video is unique in that teaches the student how to derive chords. It
      has a do-it-yourself empiricism.

### CAGED leverages the familiar in a restrictive way

The two systems use the familiar differently:

  - CAGED makes the familiar (open major chords) the framework:
    - Then bolts new knowledge onto it: chord tones, other qualities, note
      roles.

    - See notes on scaffolding as a teaching strategy (see Lindy Day notes).

  - Triad teaching presents new knowledge directly (3rds, stacking,
      qualities, inversion)
    - Then it connects that new knowledge to the familiar, e.g., by showing
      the triads embedded in the open chords.

## Comparing systems: CAGED vs triads

### Both systems to use chord voicings to visualize the neck

CAGED and triads -- at least if the former is framed with some care -- are
aiming for the same general goal, in the following way.

  - The problem. A beginner guitarist knows a little bit -- most typically the
    common chords in open position.
  - Most of the guitar neck is not familiar/fluent for the student.
  - And the student has only one way to play any chord.

Both systems make the following moves:

  - Here are some simple shapes (or, more correctly, chord voicings).

    - Triads: the voicings are the close trids.
    - CAGED: the voicings are the 5 shapes built around the 5 octave patterns.

  - Those shapes offer you several ways to play every major chord.
    - Shape playability varies by system and shape.
    - But that is an evaluation factor, not a goal/method difference.

  - The major voicings can then be modified slightly to get the other chords:
    - Triads explicitly emphasize other triad qualities: min, dim, aug.
    - But both system provide an organizational scheme for finding many other
      chord types.
    - How successfully this step occurs in practice varies between triads and
      CAGED -- another evaluation matter.

  - Collectively, those voicings knit together to create a
    grid/framework/visual-map
    - Many other musical facts can be attached to that map.
    - But this added material -- strictly speaking -- lies outside of both
      systems.

So both systems follow this schematic progression:
  - Simple chord voicings.
  - Use them to find voicings for many other chords.
  - Collectively, the voicings create a visual reference map for the full neck.

### CAGED and triads: comparison table.

    Feature         | Triad System                     | CAGED System
    ---------------------------------------------------------------------------------
    Definition      | Exact and easily stated          | Core is well defined
    Well bounded    | Yes                              | No; expansive claims
    Ambition        | Movable voicings, full neck      | Same
    Generation rule | Chord tones + string sets        | Maj open chord forms + alteration
    Chord qualities | All: maj, min, dim, aug          | All
    Voicings        | 12 per quality                   | 5 per quality
    Playability     | All playable; most easy          | Varies by shape: some v poor
    String coverage | All                              | All
    Chord tones     | All: 1, 3, 5                     | All
    Chord tone role | Bedrock: generation rule         | Supporting facts; roots are focus
    Neck regions    | 3 horiz (sets) + 3 diag (stacks) | 5 vertical (root octave shapes)
    Inversion skill | Core content                     | Out of scope

# Research

## Guitar Player Magazine 1975: Blue Bear School

Source:
  - https://www.castaliapub.com/origins-of-the-c-a-g-e-d-system/

Summary:
  - A tiny web article hosting 4 image files of a 1975 magazine article.
  - The bulk of the overview article is this quote:
    - In an article in the May, 1975, issue of Guitar Player Magazine called
      “Blue Bear Waltzes” about San Francisco’s famous Blue Bear School
      of Music, the school’s 20 year old head of guitar instruction, Keith
      Allen, lays out the logic of the five interlocking major scales,
      E-D-C-A-G. Five years later, in 1980, Keith's method would become the
      centerpiece of The Guitar Poster.
  - The rest of the page is the 1975 article -- images of it.
  - The program is indeed CAGED, with scales wrapped around the 5 shapes.
  - The system was not called CAGED, but was displayed in this order: EDCAG.

## Case study: Paul Davids

Source:
  - The Truth About the CAGED System
  - Paul Davids
  - https://www.youtube.com/watch?v=L-0c5QTQ8Q0

Summary findings:
  - Davids is one of the more influential guitar teachers on the internet, and
    a reasonable, sensible one, judging from a lot of his material. That makes
    him a strong test case: a fair-minded proponent, not a salesman.
  - His lesson is effective -- much clearer than Trapp, for example.
  - It admits the bar shapes are not all playable and emphasizes
    modifications/subsets.

  - Davids also implicitly gestures toward the terminology awkwardness and
    indirectly suggests that his mind mostly views these shapes more like
    triads than CAGED material.
    - This interpretation is more speculative; details below.

Davids mocks critiques of CAGED:
  - [00:42] And I often hear people bashing the CAGED system for absolutely
    the wrong reasons. It's something like saying: "Gravity is such a
    bullshit!"
  - He provides no specificity.

CAGED is not new: it's descriptive/organizational:
  - [00:10] The CAGED system is not a new concept or a mysteriously new
    vision of the guitar. It's just a way to describe how the guitar works.
    It's just a way to label things that already exist.

Opens up the fretboard:
  - [01:08] It really unlocks the fretboard, as they say, and makes the guitar
    a more transparent instrument.

Davids starts with E-shape bar chord and moves it up the neck, and he does a
good job explaining the shape vs chord distinction, as well as keeping the
lesson well oriented on focusing on the roots of the bar chords he
demonstrates:
  - [01:45] The most important thing you should understand is that you can
    move open chord shapes all the way up the neck.
  - [02:26] So this is an E shape and an E chord. We're gonna use the shape to
    play different chords. So we're gonna move this shape up the neck.

Davids then moves to the C shape:
  - He admits it is not an easy bar chord.
  - And says he usually plays it only on middle 4 strings -- no bar needed.
  - [06:54] So you should always have the freedom to change these shapes up a
    little bit. They aren't fixed shapes. You can always alter them to your
    liking. So if the shape you moved up is a little bit too difficult to
    play, just omit a few strings.

Davids' third shapes is the A shape:
  - Straightforward stuff.

Davids' fourth shape is G:
  - He says the full bar is almost never played.
  - [09:13] And this is a very uncomfortable shape. It's not really undoable,
    but I never saw someone play this chord like this. Myself, I never played
    it before in a song.
  - He offers a few simplifications -- all sensible.

Davids ends with the D shape:
  - He admits that the bar version is impractical.
  - [11:21] So this is a real useless shape. It's really uncomfortable. So,
    but you can just use the top three strings, for example.

The shapes, when ordered on the neck in ascending fashion, spell CAGED.
  - This gives the student 5 positions on the neck to play any chord.

Late in the lesson there is a video cutaway to a different scene where Davids
clarifies the terminology awkwardness a bit:
  - It seems that he understands these shapes much more in the vein of
    triad-thinking (as major shapes) not CAGED-thinking (as letter-named
    shapes). He does not invoke triads as a concept, but his commentary on the
    naming illustrates how his mind has organized the material
  - [14:34] So when I'm playing these chords, I'm definitely not thinking E
    shape, C shape, A shape, but I just know it's a major shape of the chord
    I'm looking for. The names are just for those who want to learn the shapes
    as a reminder.

## Case study: Eddie Lang

Source:
  - Eddie Lang Guitar Method
  - 1935
  - Downloaded pdf

Hackett's history of CAGED claims that Lang provided CAGED-like material.
  - My verdict: Lang has nothing to do with CAGED.

Lang presents material with a solid music theory grounding:
  - The first several pages go like this:
    - Fretboard mapped to the equivalent music notation.
    - Major scale notes for each key.
    - Circle of 5ths.
    - Chords of each quality and key, showing their chord tones:
      - Much closer to triads than CAGED.
    - Later, he presents many chord diagrams:
      - Yes, some of the grips are like CAGED shapes.
      - But the overall presentation is nothing like CAGED.
      - It's much more like a classic chord book.

Lang says the book is indended for advanced players:
  - Know all chords and inversions. In all keys. Plus scales, etc.
  - His easier book, Fingerboard Harmony, is similar in spirit: it has a
    strong orientation toward teaching a complete music theory grounding.

## Case study: Hackett: history of CAGED

Source:
  - The History of the CAGED system
  - Paul Hackett
  - 2026-07-31
  - https://guitarnoise.substack.com/p/the-history-of-the-caged-system

Summary findings:
  - Most of the essay uses bad history and bad logic.
  - But it correctly identifies the true CAGED origins:
    - Keith Allen: EDCAG.
    - Bill Edwards: CAGED.

Step 1: it't the tuning:
  - Hackett implies that CAGED is a product of standard tuning.
  - But that's a silly argument.
  - Every system for organizing the guitar neck is downstream of music theory
    and instrument tuning.
  - Appealing tuning as a way to explain the system's history or loic serves
    no purpose.

Step 2: bogus early historical precedents:
  - Eddie Lang:
    - No: see my notes in a separate section.
  - George Barnes Guitar Method:
    - No.
    - I paged through some of the Barnes pdf online.
    - It has no guitar-style chord diagrams at all. He works in standard
      notation, frames guitar chording as a different problem from piano
      chording, and assumes a student with a proper musical education.
  - Hendrix:
    - Hackett admits Hendrix did not know anything about CAGED.
    - But claims that JH's use of triad shapes somehow qualifies his as a
      CAGED predecessor.
    - That's a bad historical argument.

Step 3: the 1970s: Keith Allen:

  - 1975 Guitar Player Magazine: Blue Bear School article.
    - See my notes in another section.
    - Yes, Keith Allen was teaching CAGED-like material.
    - But he ordered the shapes EDCAG.

  - 1981 Guitar Poster.
    - Allen's system was expressed on the poster.
    - It include lots of music theory and chord diagrams.
    - They are arranged in 5 columns: EGCAG.

Step 4: 1983: Fretboard Logic: Bill Edwards:
  - Online reference: https://www.yumpu.com/en/document/read/55351302/fretboard-logic-volumes-i-ii-iii
  - This is the first full-blown CAGED presentation I found.
  - It begins with the 5 open chord forms.
  - Then describes barring the chords to make other chords.
  - Uses a root-based organizing scheme for other material: scales, etc.

## Case study: Hackett: Why Is the CAGED System So Important?

Source:
  - Why is the CAGED System so important?
  - Paul Hackett
  - 2021
  - https://guitarnoise.substack.com/p/why-is-the-caged-system-so-important

Hackett claims three benefits.

  - CAGED shortens the learning curve.

    - The system takes a beginner, stuck in open position, to an intermediate
      player who can find chords, and thus scales, across the whole neck.
    - Hackett never goes beyond the assertion.
    - Nor does he assess CAGED against other visualization systems.

  - CAGED is a way to apply music theory to guitar.
    - True enough.
    - But same problem as above: assertion only; no comparative analysis.

  - CAGED is a guitar-centric view of music theory.
    - "Knowing it unlocks some of the guitar’s mystery."

## Case study: Keith Wyatt

Source:
  - Blues licks and the CAGED system. Keith Wyatt: What I learned at GIT
  - Keith Wyatt
  - https://www.youtube.com/watch?v=zF4Bp8SWOqU

Summary:
  - Briefly describes what he learned at GIT in 1977.
  - He had no organized view of the guitar.
  - GIT provided a method/system.
  - Howard Roberts was the guiding teacher.
    - He organized the neck into 5 regions.
    - Built around octave shapes.
      - This is a correct description by Wyatt: yes, it's an octave system.
      - Everything else (chords, scales, arpeggios) can be attached to those
        octave-based regions of the neck.
      - These regions give the musician an orientation -- reference points
        against which all of the other melodic and harmonic stuff can be
        found.

## Case study: Justin Sandercoe: CAGED Shape Logic

Source:
  - Justin Sandercoe
  - CAGED Shape Logic: https://www.youtube.com/watch?v=HcvirpUyRWw
  - The CAGED System: https://www.youtube.com/watch?v=7MbwbWSeZjc

CAGED Shape Logic:
  - Focuses on shifting shapes across string sets.

The CAGED System:
  - Good lesson:
    - It helps the student discover/derive CAGED themselves.

  - Step 1:
    - Write F major chord tones across a full guitar neck.

  - Step 2:
    - Capo fret 1.
    - Notice: F chord tones have the same shape as an open-position E chord.
    - This is the E-shape.

  - He proceeds through the other shapes:
    - He notes that same barred shapes are awkward.
    - And he emphasizes that you can modify in the usual ways.

## Case study: Dustin Hofsess

Source:
  - CAGED Made Easy: The 3 Shapes Pros Actually Use
  - Dustin Hofsess
  - https://www.youtube.com/watch?v=3NINqKWr_NE

Most players are taught the 5 CAGED shapes:
  - But Hofsess points out that some of the shapes are impractical to play.
  - Promise to show the "practical CAGED shapes".
  - But the shapes he offers are just triads or 4-string triad stacks.

I did not review the full video in depth:
  - The gist is obvious enough.
  - The advice is sensible too.
  - But calling this advice "CAGED" is incoherent, in my view.

## Case study: Guthrie Trapp

Sources:
  - Guthrie Trapp
  - The CAGED System Explained For Guitar, parts 1 and 2
  - https://www.youtube.com/watch?v=gaTvJNa_IUc
  - https://www.youtube.com/watch?v=0m092CAYQLs

Summary findings:

  - Trapp is a great player.
  - But a chaotic teacher: the videos are casual and conversational rather
    than tight presentations.
  - So it's not fair to critique them too harshly as lessons: they are not
    quite intended as official lessons.

  - Part 1 is fairly typical discussion of CAGED by Trapp:
    - Not a formal lesson.
    - But he conveys the gist.

  - Part 2 appears to a be a response to at least some viewer confusion:
    - He doesn't specify the exact nature of the trouble/confusion.
    - It appears to relate to the confusing terminology of CAGED.

  - Trapp epitomizes the tendency to blur CAGED and triads:
    - For him, triads are inherent in the system.
    - He often frames his discussion as advocacy for CAGED, but both his
      explanations and his musical illustrations boil down to playing triads.
    - One also see heavy triad usage in his improv during these videos.

  - Top finding: the rhetorical framing is CAGED; the execution looks like
    triads. And sometimes even the rhetoric focuses on triads.

Part 2 is where things become a bit absurd:

  - As noted, he is responding to user confusion over part 1.

  - [07:52] That's an E chord C shape. But I hate the way that it's the C
    shape and you're talking about the E chord. That's confusing the shit out
    of people.

  - After playing a C chord using the shapes, in CAGED order:
    - [10:44] Yes, that spells out CAGED, which is a very clever little name
      that somebody came up with. Little did they know that they were going to
      confuse the living shit out of the entire guitar community for years and
      years and years and years to come and make a lot more work for somebody
      like me that's trying to simplify everything. Okay, so bear with me,
      friends.

  - While trying to demonstrate playing a chord progression, naming chords and
    shapes as he goes, Trapp's frustration with CAGED terminology becomes
    stark:

    - [14:21] So now I'm in G, but I'm in the D-shape. So now here's my
      D-shape. The 4-chord C is the C-shape. [Correcting himself.] I'm sorry,
      the G-shape. A-shape, G. [Again correcting.] Sorry, D. [Shifting gears.]
      See, I hate this fucking thing. The way it's confusing because it's a
      letter shape, but you're in another key. You're in another chord. So
      it's really stupid.

    - Trapp resolves the problem by referring to the chords in the progression
      via I, IV, and V.
      - Great idea!
      - But it's not CAGED -- it's core music theory.

  - He then plays for a few minutes
    - Initially playing the chord progression at every neck position, and in
      different keys.
    - Later he transitions to arpeggios and then soloing ideas:
      - He attributes it to CAGED.
      - But:
        - The triads jump through the video screen.
        - Also, the movement across the next is super fluid -- much more like
          travsersing a web of mastered triad shapes than working with the
          large shapes/positions that are the focus of CAGED.

## Case study: Chris Sherland: CAGED system pros and cons

Source:
  - Chris Sherland
  - https://www.youtube.com/watch?v=rgSdciFNmGs

A logical description and critique:
  - Some CAGED shapes are tough to bar fully.
  - Buried inside (or nearly inside) every CAGED shapes are several small, but
    complete major chords -- the triads.
  - Not only is that more chord voicing options.
  - But those triad shapes are easily transormed into minor chords.
  - By contrast, the actual CAGED shapes fail such transformations and/or
    become even more impractical to play than their major siblings.
  - Sherland says he is not a CAGED hater:
    - Good system to get guitar players "on the bus."
    - "But it is not a holistic system."

Sherland's critique does not land well because he is too timid:
  - When commenters defend CAGED against the problems he raises, his reply is
    to agree that the system is good-but-limited.
  - That gives away too much.

YouTube comments:
  - Frequent reply: "But CAGED *is* triads".
  - That's the escape hatch.
  - But it cannot be true: a system cannot claim all of music theory as its
    own property.

## Case study: Molly Miller: CAGED system explained

Source:
  - The CAGED system for guitar explained
  - Molly Miller
  - https://www.youtube.com/watch?v=-nphFK6HFjY

Summary:
  - The video is long and aimed a beginners needing a lot of hand holding.
  - I did not watch it all, but sampled some topics to get the gist.

  - Miller's presentation is well organized and reasonable -- but bloated.

  - She admits when some bar shapes are impractical and suggests subsets.
    - In shorter videos, her presentation of CAGED glosses over that.
    - But I cannot say that her handling of the topic is unreasonable here.

  - Each major section of the video focuses painstakingly on one shape.

  - The last section connects the shapes across the neck:
    - It does this by focusing on roots.

## Case study: Pickup Music: Triads and CAGED

Source:
  - Mastering triad shapes on the guitar: Applying the CAGED system
  - Julia Mahncke
  - https://www.pickupmusic.com/blog/mastering-triad-shapes-on-the-guitar-applying-the-caged-system
  - Mahncke is a journalistic and musician.
    - The article seems to be a promo product.
    - The featured lesson package is from Molly Miller, an instructor
      affiliated with Pickup Music -- at least that's my assumption.

Article opens by noting common guitar learning mistakes:
  - Learning scales without knowing how they are related.
  - Building up a random collection of chord shapes.
  - Learning new skills in bits and pieces without having a big picture.

The promise:
  - "Learning the CAGED system means you'll understand how chords are
    constructed and how chord and scale shapes are related to one another."

Step 1: diagram of the CAGED system:
  - Shows chord shapes and neck diagrams in key of C.
  - Very effective presentation of a lot of information.

  - Rows:
    - One row per letter in CAGED.
    - Each row gets its own color.

  - First batch of 3 columns:
    - Shape:
      - The CAGED shape.
      - With colored line connecting the chord tones (R, 3, 5).
    - Major pentatonic scale:
      - Scale tones.
      - With the chord line/coloring still visible.
    - Major scale:
      - Same idea, but with the full major scale.

  - Second batch of 3 columns:
    - Repeats the first 3 columns.
    - But displays the info on full guitar necks.

Step 2: triads:
  - The change in focus is abrupt.
  - We went from the nice CAGED diagram -- where some of its elements (eg
    chord/scale tones) might not be fully understood yet by a beginner reading
    the article -- to a different topic: triads.
  - The section explains how triads are constructed, the four qualities, etc.
  - A routine explanation, neither terrible nor great.
  - Then the text explains inversions.

Step 3: connecting CAGED to triads:
  - Article explains that the C-shape is a connected set of triads.
  - Then switches to discussing how to learn triads on string sets.
  - Then it says that CAGED can help with learning those triads by providing
    visual references via the octave shapes of the roots.
  - What CAGED is adding to the triad learning program is never explained.
  - Ends with assertions that CAGED helps you:
    - Visualize triad shapes and memorize them quicker.
    - Understand music theory.
    - Understand how triads are connected to chords and scales.

So the essay title promises to teach triads in an CAGED context, and the prose
switches back and forth between CAGED and triads, but the connection between
the two is never specified or explained. In that sense, the article is a good
illustration of the expansiveness of CAGED among its strongest proponents:
CAGED is presented as if triads are inherently part of the system -- even
though triads necessarily belong to every visualization system.

## Case study: Alex Farran: CAGED System Survival Guide

Source:
  - CAGED System Survival Guide! Everything you need to know + Musical examples! Chords, Triads & Scales
  - Alex Farran
  - https://www.youtube.com/watch?v=v8bNsQhYYP0

Summary:
  - Excellent lesson (best I found): explains CAGED very clearly.
  - Focuses on which subsets of the shapes are the most practical.
  - Incorporates the capo as a teaching device.
  - Good musical exercise: "Hey Joe" in each position (has all needed chords).

  - Spends time explaining extensions of the topic:
    - Creating other chords relative to the major shapes.
    - Discusses how triads sit within the CAGED regional map.

  - Farran summarizes CAGED as a useful organizational tool:
    - Provides octave-based regions, and their ordering.
    - Thus breaking fretboard down into usable chunks.
    - Within each region, a large major voicing sits.
    - Other musical knowledge can be related to those regions.

## Case study: Tommaso Zillio: CAGED scale system bad

Source:
  - Tommaso Zillio (was a student of Tom Hess).
  - Why the CAGED scale system is bad for you
  - https://www.musictheoryforguitar.com/whythecagedscalesystemsucks.html

Focused narrowly on the scale system.

"There are other methods to visualize the fretboard that allow you more
freedom of expression and at the same time are easier to learn."

Problems with CAGED scales:

  - They do not integrate well with arpeggios:
    - I believe him, but he doesn't explain specific problems/solutions.
    - This weakness leads toward CAGED-oriented players to use more scalar
      playing -- and fewer arpeggios.

  - Works only with major:
    - Not convincing.

  - Inferior to 3NPS:
    - 3NPS is a more regularized system.
    - And is less position bound:
      - This is valid.
      - The 3NPS system has 7 scales shapes.
      - They slice (slightly) diagonally.
      - The guitar itself (frets and the mechanics of bar chords) has some
        design bias favoring vertical regions.
        - CAGED reinforces that bias.
        - 3NPS, having more shapes, with a slight diagonal orientation, thus
          seems a bit more condusive to horizontal dynamic movement.

  - The patterns are more difficult to memorize:
    - Must remember 2 vs 3 notes.
    - 3NPS is fully regular.
    - This is asserted but never proved.
    - I'm a bit skeptical:
      - It is not difficult to learn the repeating step-patterns found across
        all of the 5 octave-based scale patterns.
      - The 3NPS system also requires memorizing a step-pattern to keep track
        of which strings need whole-whole, whole-half, or half-whole.

  - Cannot be easily extended to other scales:
    - Not explained well.
    - Might be true?

Zillio grants that the CAGED system is useful as a bridge:

  - Between pentatonic scales -- themselves aligned with the 5 octave regions
    -- and the diatonic/modal scales.

  - This is a sharp point:
    - Tracks my experience.
    - Focuses on the core idea of CAGED: the octave regions.

Zillio says CAGED is not consistently defined:

  - Zillio calls it inconsistency, but I would describe it as poorly bounded.

  - "I have seen teaching the octaves on the fretboard and calling it 'the
    CAGED system'. It is not"

  - "In a book whose author will remain anonymous I have seen the
    3-notes-per-string patterns as 'a variation of the CAGED system'."

  - "Lots or people like 'the CAGED system', but each of them is rooting for
    something different."

## Case study: Tom Hess: CAGED hurts guitar playing

Source:
  - 7 Ways The CAGED System Hurts Your Guitar Playing
  - Tom Hess
  - https://tomhess.net/WhyTheCAGEDSystemHurtsYourGuitarPlaying.aspx

Problem #1: The CAGED system makes it harder to develop your guitar speed
  - Hess is convincing: explains the alt picking issues well.

Problem #2: You Will Have A Harder Time FLUENTLY Improvising Guitar Solos
Using The Entire Fretboard
  - Explanation is not convincing.
  - It dwells on 5 vs 7 scale patterns.
  - Never explains why 5 is inherently problematic.

Problem #3: Your Guitar Solos Will All Tend To Sound The Same
  - Confined to vertical regions.
  - Not explained too well, but the gist seems plausible:
    - The guitar itself (nut + frets) encourages vertical thinking.
    - CAGED reinforces that.
    - Diagonal patterns encourages variations from that mindset.

Problem #4: It Will Be Harder For You To Creatively Use Arpeggios In Your Guitar Solos
  - Similar to Zillio.
  - Valid argument.
  - Shredders like Hess and Zillio are true experts on speed:
    - I trust that they are figured out how to play fast-clean arpeggios.

Additional problem: not as easy to teach:
  - Five patterns for 7-note scales.
  - Teaching 7 patterns offers students a clearer visualization for each mode.
  - Seems valid, albeit not fatal for CAGED.
  - It does seem helpful to a student to show them a mode pattern where the
    lowest note is the mode's `1` scale tone -- helps the student visualize
    the structure of the mode.

Problem #5: Using CAGED Makes Playing Guitar With Emotion Much Harder
  - Not convincing: emphasizes argument that CAGED is major-only (not valid).

Problem #6: CAGED Is Not Compatible With Most Other Scales Or Modes
  - Not convincing: 7 vs 5 and major-only again.

Problem #7: You Will Have A Hard Time Communicating With Other Musicians
  - Valid.
  - Certainly true for non-guitarists.
  - Even true among guitarists: "E-shaped G chord" and similar awkwardness.

## Case study: Lindy Day: Why I Don't Teach the CAGED System

Source:
  - Lindy Day
  - Why I Don't Teach the CAGED System
  - Premier Guitar, 2023
  - https://www.premierguitar.com/lessons/caged/why-i-don-t-teach-the-caged-system

Summary:
  - Strange essay, with one interesting point.
  - Does not answer the title question.
  - Does not critique CAGED.

  - Explains that CAGED is a scaffolding teaching strategy.

    - "Instead of directly learning how chords are constructed, students learn
      chord shapes they’re already familiar with, but move the chord shapes to
      new locations on the neck."

    - Advantages of the strategy:
      - Building connections based on known concepts (chord shapes) speeds up
        learning.
      - Scaffolding minimizes frustration.
      - Scaffolding is catered to students who are quick to give up.

  - But then he suggests chord inversions as another scaffolding:
    - But inversion isn't a scaffolding: it is a new skill/knowledge.
    - Rest of essay rambles about a musical example.

