
<!-- TOC

    ## Overview of documents
    ## Project setup
    ## Common dev tasks
    ## OAuth clients: keeping Google happy
    ## Post editing process
      ### High-level review
      ### Mid-level review
      ### Low-level review
    ## Publishing a post
    ## Testing scenarios
      ### Deleting all video stashes
      ### Creating a cloud-newer video
      ### Testing: Supabase down
    ## Known issues
      ### YouTube captions auto-reappearing
    ## Markdown notes
    ## V3 ideas: other video sources
      ### Vimeo
      ### Other online platforms
      ### Local video files
      ### Open-source LoopLlama project

-->

## Overview of documents

    Document                    | Audience | Note
    --------------------------------------------------------------------------------
    loopllama-v2-help.md        | user     | Help docs
    loopllama-v2-keybindings.md | user     | Key bindings
    --------------------------------------------------------------------------------
    road-map.md                 | dev      | TODOs for LoopLlama and F5
    dev-notes.md                | dev      | Dev notes: common tasks, markdown notes, v3, etc
    tasks.py                    | dev      | Invoke code for common dev tasks
    architecture-notes.md       | dev      | Overview of software, architecture, schema, etc
    writing-notes.txt           | dev      | Rough notes for future F5 posts
    deployments.json            | dev      | Build numbers and artifacts for deployments
    text-elements.md            | dev      | Listing of the app's text elements
    ldiff                       | dev      | Python to smart-diff LL data exports
    create_db.sql               | dev      | Create/configure Supabase tables
    select_user_video_count.sql | dev      | SQL snippets for manual queries in Supabase

## Project setup

Initial Ruby setup:
  - Installed Ruby via Homebrew (see computer-setup).

Initial project setup:
  - Declare dependencies: see Gemfile.
  - Install:

        gem install bundler
        gem install jekyll
        bundle install

## Common dev tasks

Serving websites locally:
  - Serves both LoopLlama v2 and The Fifth Fret.
  - For the latter, serves drafts and unpublished.
  - For PID and log files, see loopllama/v2/logs/.

        inv serve
        inv status
        inv follow
        inv kill
        inv clear

LoopLlama: deploying:
  - See tasks.py for details.

        inv deploy
        inv builds               # Optional: to see latest build number.
        git push origin master

        # Wait: monitor progress in GitHub Actions.
        # Check build number on LL production: `dI` (Data > Inspect).

  - Build warnings:
    - Expected (can be ignored):
      - Warnings:
        - outDir is a parent of root.
        - publicDir inside outDir.
      - Both come from building straight into v2/ (where the site is served).
      - Harmless: sources live in src/ and emptyOutDir is false.

LoopLlama: running tests:
  - These tests check several of the pure data functions.
  - Especially those with trickier logic or edge-case bugs.

        inv test

LoopLlama: lines of code:

        inv loc

## OAuth clients: keeping Google happy

Google emails periodically saying that the OAuth clients for LL prod and dev
have not been used and will be deleted soon.

Steps to refresh the last-used date of an OAuth client:

  - Repeat for each LL environment (dev and prod)

    - Go to LL and sign out.
    - Close all LL-related and Google-related tabs.
    - Open www.google.com
    - Sign out of Google account.
    - Go to LL.
      - Accounts => Sign in with Google.

Steps to see what Google thinks is the last-used date of an OAuth client:

  - Navigate to the Google Auth Platform:

    - Shortcut (use these URLs if they still work):

        https://console.cloud.google.com/auth/clients?project=loopllama-dev
        https://console.cloud.google.com/auth/clients?project=loopllama-prod

    - Longer route (but more robust to URL rot):

      - Go to Google Cloud home page:

          https://console.cloud.google.com

      - Select the app/project: prod or dev.
      - Click "View all products".
      - Click Google Auth Platform.
      - Click Clients.

  - Click the link to LoopLlama Prod (or Dev)
  - Check the last-used date.
  - Note that the date can lag a few days.

## Post editing process

### High-level review

Included:
  - The argument.
  - The ordering of points.
  - The staging of examples.
  - Logical and rhetorical/framming transitions.
  - Essay title.
  - Section titles.
  - Essay excerpt.
  - Factual claims: are they sufficiently supported via logic, common sense,
    or sourcing?

Not included:
  - Wording or specific phrasing (except as it relates to the argument and
    framing points noted above).
  - Routine copyediting: typos, grammar, formatting consistency, etc.
  
### Mid-level review

Process:
  - Usually a section at a time.
  - Focused on improving/sharpening the writing.

Included:
  - Wordiness and redundancy.
  - Tightening the writing at the paragraph level to make the same points in
    fewer sentences or words.
  - Weak or vague words.
  - Hedging or qualification without necessity or purpose.
  - Throat-clearing.
  - Sentence rhythm — monotony in length or structure.
  - Paragraph topic sentences.
  - Paragraph unity — paragraphs trying to do two things at once.
  - Transitions between paragraphs.
  - Repetition — same word or phrase used too close together without
    intentional effect.
  - Tone consistency.
  - AI tells: the points above will mostly handle this indirectly, but if
    anything jumps out, please flag it.

Excluded (unless something glaring jumps out):
  - Essay argument and structure — already handled at the top level; don't
    relitigate.
  - Factual claims and link accuracy — already covered.
  - Typos, spelling, punctuation — save for final copyediting pass.
  - Markdown/formatting — save for final copyediting pass.
  - Essay and heading titles -- already covered and nailed down.
  - Essay excerpt -- already covered and nailed down.

### Low-level review

Included:
  - Typos and misspellings.
  - Grammar.
  - Punctuation consistency: em-dash style, serial comma, footnote marker
    placement relative to punctuation.
  - Capitalization consistency: proper nouns, heading style (sentence case
    throughout, or title case throughout).
  - Backtick usage: consistent application to key names, code, and inline
    technical terms.
  - Custom formatting elements (e.g., `<span class="phead">`): consistent
    syntax and usage.
  - Number formatting: counts and quantities used statistically should be
    numerals, not words.
  - Link completeness: all used labels defined; no orphaned definitions.
  - Link and footnote ordering: text order for both markers and definitions
    (for links in footnotes, use the note's appearance in the main text as the
    position for ordering).
  - Frontmatter: required fields present (title, excerpt, tags, published
    flag).

Excluded (unless something glaring jumps out):
  - Writing quality — wordiness, rhythm, transitions, paragraph structure
    (mid-level).
  - Argument, structure, factual claims (high-level).
  - Essay title, section titles, excerpt — nailed down at higher levels.

## Publishing a post or page

Final checks:
  - Finish editing.
  - If present, remove `published: false` from frontmatter.

Move the draft into _posts:
  - Add a non-future DATE to the file name.
  - But preserve the file's prior SLUG if it was used for linking.
  - Add file names to f5-ll-road-map.md.

Commit and push.
  - Check the public F5 site after Github Action finishes.

Request Google indexing for relevant posts/pages:
  - Google Search Console > URL Inspection > paste URL > Request Indexing.

Announce:
  - Fingerstyle Five.
  - Socials.
  - Etc.

## Testing scenarios

### Deleting all video stashes

Phase 1. Run from dev console:

    const LLKEY = 'loopllama-v2';
    const state = JSON.parse(localStorage.getItem(LLKEY));
    state.stashes = {};
    localStorage.setItem(LLKEY, JSON.stringify(state));

Phase 2: hard reload from console:
  - CMD-SHIFT-R.

### Creating a cloud-newer video

Get a video ID for testing. Edit MVID and N_HOURS as needed.

Phase 1: backdate the local video by running this from dev console:

    // Setup.
    const LLKEY = 'loopllama-v2'
    const MVID = 'aYfwRktvFNc'
    const N_HOURS = 24;

    function checkVid() {
      let state = JSON.parse(localStorage.getItem(LLKEY));
      let vid = state.videos.find(v => v.id === MVID);
      console.log('VIDEO_NAME', vid.name);
      console.log('LAST_MODIFIED', new Date(vid.last_modified));
      return [state, vid];
    }

    // Backdate, write to localStorage, then confirm.
    let [state, vid] = checkVid();
    vid.last_modified -= 60 * 60 * 1000 * N_HOURS;
    localStorage.setItem(LLKEY, JSON.stringify(state));
    checkVid();

Phase 2. Check.
  - Hard reload from the console: CMD-SHIFT-R.
  - Run "Setup" code from above.
  - Run checkVid().
  - Close console.
  - Run `dc`: should see a cloud-newer video.

### Testing: Supabase down

Steps:

    Dev Tools =>
    The "..." menu =>
    More Tools =>
    Request conditions =>
    Block =>
    Pattern =>  *://*.supabase.co/*

## Known issues

### YouTube captions auto-reappearing

Symptom: YouTube's closed captions turn themselves on in the embedded
player, usually on the first video of a new browser session. Not an LL
bug -- documented as a Quick start gotcha in loopllama-v2-help.md.

Cause: YouTube's player stores a preference key
(yt-player-caption-persistence) in the iframe's own localStorage under
www.youtube.com, recording whether captions default on or off. The YT
iframe is a third-party context relative to LL's page, and browsers
with strict cross-site tracking protection (Brave's default "Block
third-party cookies" setting, Safari's Intelligent Tracking
Prevention, and likely others) block or clear that iframe's storage
between sessions. With no stored key, YouTube falls back to its own
default, which now appears to be captions-on. Confirmed causally:
manually clearing the iframe's localStorage for www.youtube.com under
LL reproduced the bug; loosening Brave's third-party cookie setting
for LL's page (Shields icon > Advanced Options > Cookies > "Allow all
cookies") fixed it for good.

Dead end worth remembering: the YouTube embed parameter
cc_load_policy only forces captions ON (value 1). At 0 or unset it has
no "force off" effect -- confirmed by testing it live and still seeing
captions. It cannot fix this.

Rejected fix: calling the undocumented YT IFrame API method
player.unloadModule('captions') on every PLAYING transition did stop
the symptom, but was the wrong fix -- it would silently strip captions
for any user who actually wants/needs them (accessibility, language
learning). Reverted in favor of the help-doc gotcha above; never
committed, so no trace of it in git history.

## Markdown notes

Notice syntax/styles:

  - Simple marker before the target paragraph.

      gray/blue-gray | {: .notice}          | .
      forest/teal    | {: .notice--primary} | info items
      steel-blue     | {: .notice--info}    | .
      brown/amber    | {: .notice--warning} | .
      red            | {: .notice--danger}  | warnings
      green          | {: .notice--success} | success advice

  - Enclose multiple paragraphs as the target:

      <div class="notice--primary" markdown="1">
      Blah blah
      </div>

Linking:

  - Link to headings:

      Anchor | ### Foo-bar heading {#blort-x}
      Link   | [see foo-bar](#blort-x)

  - Anchor on raw paragraphs: must use HTML directly:

      <a id="blort-x"></a> Blort-X. Blah blah
      blah blah.

## V3 ideas: other video sources

### Vimeo

Vimeo has a well-documented Player API (postMessage-based, similar in
structure to YouTube's IFrame API). It supports play, pause, seek,
get/set duration, playback rate, and events -- everything LL needs.
A meaningful amount of music lesson content lives on Vimeo.

Feasibility: moderate. Would require a second video controller adapter
(`VimeoController`) alongside the existing `YouTubeController`. The
current `videoController.js` wrapping pattern would need to become a
formal adapter interface, with source type detected from the URL.

Verdict: doable, less compelling than local video (below). Deferred.

### Other online platforms

Twitch (live-stream focused), Dailymotion, Facebook Video, TikTok,
Instagram: none have usable programmatic APIs for the kind of
seek/loop/rate control LL needs. Not worth pursuing.

### Local video files

Many users -- especially the primary use case -- have guitar lesson videos on
their computers: purchased downloads, DVD rips, saved YouTube videos, etc.
These can't use the YouTube IFrame API, but they can use the HTML5 `<video>`
element, which natively supports everything LL needs:

- `play()`, `pause()`, `currentTime` (seek), `duration`, `playbackRate` -- all
  native, synchronous, no API handshake
- MP4, WebM, and MOV (macOS) all work
- Implementation is simpler than YouTube, not harder

Serving local files: run a simple HTTP server from a directory of symlinks
pointing at the actual video files (e.g. `python3 -m http.server 8080`).
Startup automation (an `inv` task or ~/bin script) handles both launching the
server and generating a JSON manifest of available videos.

Manifest format -- a bare list of URLs, nothing more:

    { "videos": ["http://localhost:8080/my-solo.mp4", ...] }

The URL is the identity key for each video. LL derives a default display name
from the filename (extension stripped, hyphens/underscores replaced with
spaces); the user can refine it via the existing edit-video modal.

On startup, LL fetches the manifest from a configured URL (default:
`http://localhost:8080/manifest.json`). Any video URL not already in the
library is added silently; duplicates are skipped. If the fetch fails (server
not running), LL does nothing -- no error, no message. This is the normal case
when running against YouTube.

New videos land in `_appState.videos` like any other video, persist to
localStorage, and can be synced to the cloud via ds/dr.

Architecture: `videoController.js` becomes an adapter interface. LL detects
the source type from the URL (YouTube domain → YouTube adapter; localhost or
video file extension → HTML5 adapter) and instantiates the right controller
via a dual-controller pattern (both initialized at startup; active one shown
based on video type). The rest of the app -- loops, marks, sections, speed,
timeline -- is unchanged.

This effort would also include a metadata migration to add a video.type
attribute, which would hold either "youtube" or "local".

This is also the key enabler for a proper open-source release (see next
section): users who run LL locally get full LL features on their own video
library without any cloud dependency.

### Open-source LoopLlama project

Currently LL lives inside the hindman.github.io blog repo: the code is public
but the project isn't structured for outside contributors or users. A proper
open-source release would involve:

- Separate repo (e.g. github.com/mhindman/loopllama)
- README with install steps: clone, `npm install`, etc.
- LICENSE file (MIT is the natural choice)
- `.env.example` committed as a template showing required variable names
  without real values -- standard convention for projects using env vars

The local video feature makes this more immediately useful: a user who clones
LL and runs it locally gets full LL functionality on their own video files,
with no YouTube dependency, no Supabase account needed for basic use
(localStorage-only mode already works).

Supabase for contributors: anyone wanting the full persistence and sharing
features would need their own Supabase project. A setup guide would be
required. This is a manageable ask for a small community.

