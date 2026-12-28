# How changes were built

The route each change took, what went wrong on the way and how it was checked. Design rules live in the `portfolio-design` skill; this is the background to them. Add to it when a change teaches something.

## New contact page (#29, closed #14)

**Problem.** `/contactBeta` was a carousel that hid three of its four options.

**Route.**
1. Suggested a direction and waited: four panels that expand, plus a bolder fill-in-the-blanks note that wasn't chosen.
2. Built it on a throwaway route (`/contactCharlie`), so both existing pages stayed as they were.
3. Refined it in rounds: tall artwork for phones, an animated picture per panel, then more jokes and more varied people.
4. Moved it to `/contactBeta`, replacing the carousel.
5. Offered it on `/contact` as an opt-in with a way back, remembered in a cookie so the server renders the right page. `router.refresh()` swaps versions.

**Decisions.**
- The floating dock was dropped: the panels do its job.
- On phones the "Let's talk" title is hidden from view, to give the panels the screen.
- Pictures are CSS keyframes on inline SVG. Speech bubbles are HTML, so their text stays readable at any picture size.
- The tall artwork was generated once from shapes in the wide files. The script isn't in the repo, so edit the files directly.

**Fixed later: the envelope faded out and back in while still in view.** After switching tabs, Chrome drew it moving about 230px when the styles said 580px: it kept the `cqw` distance from when the panel was still narrow. The stage now spans the panel and the keyframes use `50%`. Reproduced and checked with screenshots during normal playback. WebKit's computed positions were right before the fix; its drawn frames weren't compared.

**Went wrong.**
- The phone shook far too hard: `.phone` named both the handset and the box around it.
- An envelope that loops and also takes off on "Send email" could get out of step. The button now jumps the loop's own clock to the sealed moment.
- On 320 × 568 the pictures were squeezed to almost nothing. Short phones get slimmer rows, smaller text and larger figures.

## Invitation banner (#30)

The first version was easy to skim past. The glow and circling border are on an inner element: `data-enter` already uses `animation` on the outer one, and a second rule would replace it.

## Header name animation (#37)

- Uses the Web Animations API (`element.animate`), because the path is measured from the letters' positions at click time.
- Each letter is its own `inline-block`. The link keeps its name through `aria-label`.
- The wordmark has its own `view-transition-name`, shown live in `globals.css`, so the bounce isn't frozen or ghosted while the page changes.

## Copy over plain http (#37)

Found on a phone using the computer's network address: `navigator.clipboard` is missing there. `saveToClipboard` now falls back to a hidden text field and returns whether it worked.

## Clickable work history (#33)

- Phones have no hover, so linked cards and headings carry a `ui.openCue` pill at all times.
- The timeline logo is opened by stretching the company link over it with `::before`. This keeps one tab stop and leaves the logo's page transition alone.

## Homepage sky (#15)

- Everything is inline SVG and CSS in `app/home/sky`. No new dependency.
- One rule, `animation-play-state: var(--play, running) !important`, pauses hidden scenes. Plain `paused` rules lost to later `animation` shorthands, and hidden birds and owls kept animating.
- Each bird wing is two shapes, the outer one nested in the inner and pivoting at the elbow with its own keyframes. An earlier version scaled the whole outline, which read as the bird tilting.
- The sunset is a steady `.dusk` band, a `.blaze` glow and `.sunbeams` that pulse, and a stroke along the far hill's crest. All but the stroke are centered on `--set-x` and `--set-y`, where the sun sets; the stroke's gradient has its own stops.
- Pale swirls on the disc made the setting sun look like a moon, so the disc has no surface detail.
- The moon's phases are one shadow path blended between six shapes with SVG `<animate>`, which works where CSS `d` doesn't. CSS can't stop it, so `Moon` pauses it from script.
- Crossing clouds and birds start at `left: x%` and travel in container units (`cqw`), so reduced motion leaves them in place.
- The background beams were removed from the page. `components/ui/background-beams.tsx` is now unused.
- The hero's gradient ends on `--sky-3` instead of `--bg`, so the hills stand out and the near hill meets the page.
- On a phone the top section is taller than the screen: the hills, sunset and owls show after a short scroll.
- A sunset cloud is a CSS mask with a sky-sized light inside it that moves the opposite way at the same speed, so the light stays on the sun. Both animations must share duration and delay.
- Cost, measured in headless Chrome with the processor slowed 6x: all themes held 60fps and loading barely changed, but the continuous animation keeps the main thread busier than the old page (twilight about 60% against 20% while the background beams were still there, about 20 points of it theirs).
- `useArrival` waits for `requestIdleCallback` (a frame and a timeout in Safari, which lacks it), mounts the sky, and plays the entrance with `element.animate` in a layout effect. Each animation ends on the theme's own styles, so it never replays on a theme change.
- Coming in on load takes 2.5s and a theme change 1.5s. On load the sun or moon is offset with `translate`, across and down as separate animations (the second `composite: 'add'`): a middle keyframe made a corner that looked jumpy.
- Because it is an offset, switching theme mid-entrance bends the path. Animating `left` and `top` themselves made the sun jump hundreds of pixels.
- `data-arriving` on the sky holds the sun's light until the entrance ends. It uses `filter`, which the themes' `opacity` can't override.
- The sunset's rim is mounted with the rest of the sky. In the server's page it flashed before the sun set off.
- On a theme change the sun's light is delayed by a `transition-delay` set only by the theme that shows it, so leaving is immediate.
- The daytime beams are two `conic-gradient` layers inside the sun's box, turning against each other. The sun has no `filter` by day, which would redraw them every frame.
- The lens flare is its own sky layer: its reflections start at `--sun-x`/`--sun-y` and travel in `cqw` across the open strip above the picture. Their first sweep is delayed until the sun has arrived.
- A day cloud's gold edge uses the sunset clouds' trick, through a mask that is a blurred stroke inside the cloud's outline.
- To see a moon phase, `pauseAnimations()` on its `<svg>` and `setCurrentTime()`.

## Nudges (theme button and "Try it")

- `Nudge` wraps its target in a few spans, so a move, a swing and a dodge can each animate their own element. The bubble sits outside them, so it doesn't rotate.
- What it remembers is in `localStorage` under `nudge:<id>`, not a cookie: the server never needs it, and the `theme` cookie only lasts until the browser closes.
- A visit counts after `delay` (3.5s, or 8s for "Try it") on the page with the tab showing. Leaving sooner doesn't use up an appearance.
- Using the element records that even on pages where the nudge is off, so someone who found the theme button elsewhere is never nudged.
- `--drop` is how far a move lowers the element. The bubble sits below it, and the cord stretches to it.
- The MUI tooltip is hidden while a nudge is showing, or it covers the bubble.
- To play an appearance, in the browser console: `dispatchEvent(new CustomEvent('nudge:preview', { detail: { id: 'theme', act: 3 } }))`. Acts count from 0, and nothing is remembered.
- To start over: `localStorage.removeItem('nudge:theme')`. For the contact page, use `contact` in place of `theme` in both commands.
- `--cord` is how far above the element the cord starts: the header's edge for the theme button, the card's edge for "Try it".
- The wrapper's spans stretch with it, so "Try it" can stay full width on phones. The button is styled by class, because it is no longer a direct child of the invitation, and the bubble's close button is a `button` too.
- "Try it" swaps the whole page, so its answer to the click only shows until the new page arrives.
- With `endless`, `used` starts again once every act has played, keeping the last one so it can't play twice running.
- A 3s hold clears the memory. The click that follows letting go is stopped in the capture phase, before the element's own handler. It works with a mouse or a finger, not the keyboard.

## Character and holiday scenes (#47)

- `SceneLoader` checks the width and path, waits for the page's `load` and then an idle moment (at most 2s more, the timeout in `whenIdle`), then loads `SceneStage`. Each piece of art is downloaded only if drawn.
- `drawVisit` (`rules.ts`) returns the facts, one body, at most one hat and a list of things; `SceneStage` only draws them. Santa is drawn first and items with `not` look back at what is already there, so the order of `ITEMS` matters.
- `rules.ts` has no imports, so `scripts/check-scene-rules.mjs` can run it directly with Node, which strips the types.
- What stands on the ground is portalled into `[data-scene-slot]`, between the hills and the trees. Buttons go outside the sky, which takes no clicks.
- The sky's own layers are switched off with `:has`. `data-backdrop`, on the beach or North Pole art, fades out the hills. `data-no-trees` and `data-no-birds` come from the draw itself, so they are in place before any art has downloaded.
- While a scene is on its way, `SceneLoader` renders `data-scene-pending`. `useArrival` watches for it to go before drawing the sky, so the sun or moon comes in over the scene's own horizon; after 4s it gives up waiting. The same marker keeps trees and birds hidden if that happens. It goes once the scene is drawn. Before this, the owls appeared and then vanished when the beach or North Pole arrived. The hills are in the server's page, so they still cross-fade.
- Beach and North Pole centrepieces are placed from the middle of the window (`calc(50% ...)`), which keeps them in the gap between the words and the portrait from 801px up. Things behind the portrait are meant to be.
- The owl trees are 240px wide (170px up to 1100px), and nearly the whole height of a snowman. When there is a snowman on the hills the character stands at 34% rather than 25%, to leave him a clear spot.
- Palm fronds are drawn from each one's spine (`palmShape.ts`), and the bulbs hang along the same curves.
- The character is a small state machine: away, walk in, look up, talk and pause, goodbye, walk out. A scene reacts through `onPhase`, and can speak through `say`, which holds the script while the character stands. It must not hold a walk: an early version restarted the walk timer on every lyric.
- A `greeting` is said first and doesn't count against the scene's number of lines.
- `useGestures` draws the arm and eyes straight to the page each frame. While Santa is overhead the eyes follow him.
- The goodbye wave is a second right arm (`.waveArm`), swapped in for the hanging one: only its forearm moves, about the elbow. Rotating the hanging arm at the shoulder left the elbow bent the wrong way. Flurry's waving and head tapping work the same way.
- The tune is synthesized with Web Audio (`useCarol`), so there is no audio file. Lyrics and lights run on timers whether or not sound was asked for.
- Falling snow is three sliding background tiles, so it costs the main thread nothing.
- Measured in headless Chrome with the processor slowed 4x, before the North Pole and Flurry: the main thread was about 19% busy with the sky alone at night, 28% with the northern lights; the beach with its lights off measured the same as the sky alone. Graphics cost wasn't measured (#56).
- `/auroraBeta` and `/rocketBeta` are earlier prototypes, with their own controls. The rocket isn't a scene yet.
- Preview from the console on `/home` or `/sceneBeta`: `dispatchEvent(new CustomEvent('scene:set', { detail: { scene: 'northpole', weather: 'snow', with: { flurry: true, santaFlight: true } } }))`.

### Carols by the tree

A fourth scene, added beside the others. `Carols.tsx` draws the tree, presents and carollers; `useCarollers.ts` sings; `songs.ts` holds the carols.

- Three synthesized singers: the tune, a slightly late and detuned copy, and one an octave down. Each is one unbroken tone that slides between notes, with a waver that grows as a note is held, three band-pass filters for the vowel of each syllable and a generated hall echo. The first version (buzzier tones, all starting and stopping together) sounded robotic.
- One press plays one of sixteen carols, about 14 to 16s, and closes the audio. Pressing while they sing stops them; the next press moves on. The first is picked at random.
- The lens flare became an item (`sunGlare`) that the rules drop over Christmas, marked on the page with `data-no-glare`.
- A scene can now set its usual `weather` and `ground`. A preview can still ask for clear weather.
- Checked in headless Chrome: song lengths and labels, a real click starting audio, rendered loudness (peak under 0.6, no clipping), stopping on a second press, scene change and leaving the page, the return visit, two Santa passes, all three themes, 801 to 1920px, a phone and reduced motion. How natural the singing sounds can only be judged by ear.

## Upcoming page

- `/upcoming` lists what is planned, grouped (friendlier for visitors, the sky, pages, speed and polish, under the hood, content). `app/upcoming/items.ts` holds the groups and one line per GitHub issue; `page.tsx` only draws them. The page links to GitHub for details and progress. It started as `/todo` and was renamed before it was ever published.
- **Audit (December 2026).** The first version listed some issues whole when most of the work had shipped. Each item was checked against the issue's ticked boxes and the code, and in Chrome where a behavior could be tried. Result: the logos on the work history timeline are clickable but the banner logos and project images are not (#31); the mobile menu still stays open and the page stays locked after Back (#28); the nav highlight has no sliding indicator (#32); the Prime Cube link still returns 404 (#4). The scene manager, winter and holiday extras, holiday scenes and weather (#49, #50, #51, #57) are mostly done and now name only what is left, the northern lights are done within #45, and #47 is a finished parent, so it has no line.
- **Sub-bullets.** An item is a short title, with what is left under it as a tree (`details` in `items.ts`): a line down the side and a tick to each point, ending in a corner at the last one, drawn with CSS borders, not characters. They sit in their own list beside the link, not inside it, so the link's name stays the title and a screen reader reads the points as a list. The tree color is `--tree`, a mix of `--muted`, because the card border color is too faint for a thin line. What is already done goes in a detail starting "Already done:". Checked at 1200px (twilight) and 390px (light).
- "Friendlier for visitors" gathers what helps people use the site: text size controls (#76) and language selection (#77), both split out of the old settings-menu issue (#13), a pause control (#67), a changelog dialog (#75), the mobile menu Back fix (#28), the sliding nav highlight (#32) and clickable images (#31).
- It is hand-written on purpose. Reading the issues from GitHub at build time would hit the unauthenticated rate limit from Vercel's shared addresses, and would leave the page empty when it failed.
- It is not in the navigation, not in the sitemap and carries `noindex`, like the `*Beta` pages: a working list, not something for search results.
- Checked on a production build in headless Chrome: three themes, 1200px and 390px, no sideways scroll, one `h1` and `main`, 43 links with the right addresses, no console errors, and that every open issue is on the page, apart from those already in code or in the pull request. It was built against the Next 14.2.35 installed locally.

## New Year's fireworks and countdown (#52)

- **Rules.** A new fact, `event` (`newyear` on December 31 and January 1, from `eventOf`), beside `occasion`, which still says holidays up to January 6. Santa and elf suits and hats need `event: none`, so they're put away on those days; `partySuit` (hills only, brings `partyHat`) and `partyHat` need `newyear`. The `fireworks` scene needs dusk or night and the event, has clear weather, never has birds or the winter coat (so the party suit is always worn), and is the likeliest scene on the 31st (share 4 against 2 for a plain visit). The `fireworks` item is the scene's own, like the northern lights. `yarn check:scenes` got the new dates and five new rules.
- **Fireworks.** `Fireworks.tsx` is a canvas the size of the sky slot: rockets are short streaks that climb and slow, then burst into 46 to 70 sparks (peony, ring, or gold willow with more gravity). Sparks have drag and gravity and are drawn as short lines from their last position, on a canvas that is faded each frame with `destination-out` rather than cleared, which leaves trails. Dots looked like dotted lines at first; streaks fixed that. The pixel ratio is capped at 2, at most 700 sparks, and launches pause when the sky is off screen (`IntersectionObserver`) or the tab is hidden. With reduced motion it draws five bursts caught in mid-air, once, and again when resized.
- **Countdown.** `useMidnight(date, run)` takes the scene's idea of now (a preview can pretend) and carries on from it with `Date.now()`, so it keeps time after a throttled tab. It returns the part of the show (`eve`, `near`, `finale`, `new`), the label and whether the character cheers. It only updates when the text or the part changes, about once a second. The label is a `role="timer"` div with a fixed `aria-label`. The numbers pop in with a keyframe, off under reduced motion.
- **Character.** `party` outfit (dark jacket, gold bow tie and buttons) and `party` hat (striped cone with a pom-pom) in `Figure.tsx`; `newYearLines`; the greeting on December 31 is "Happy New Year’s Eve!" (it said "Hope you had a merry Christmas!" for the whole of the 26th to the 31st before). At midnight it says "Happy New Year!" if it is on screen.
- **Preview.** `/sceneBeta` has a time field next to the date, since the countdown can only be tried from just before midnight.
- **Checked** (Chrome, 1280px; `/sceneBeta` and `/home` with the browser clock set to 23:59:25): the countdown runs 0:26 down to 10, 8, 7 … 1, "Happy New Year!" and then goes; the sky goes from sparse to the finale and back to calm; a burst crossing the heading leaves it readable; twilight and night; reduced motion (still bursts, countdown still runs); January 1 (fireworks, no countdown); no console errors. Not tried: light theme beyond the rules (the scene is greyed out by day), Safari, Firefox, a real midnight, frame rate on a slow machine, a screen reader on the timer.

## New Year's: the ball drop, the banner, resolutions, year glasses and a year in the fireworks

Built on top of the fireworks (`new_years_scenes`, cut from `new_years_fireworks`). The event runs from December 28 (`NEW_YEAR_FROM` in `rules.ts`) to January 1, so the costumes are put away and the scenes start earlier than the countdown does; the countdown, and the ball's drop, are still December 31 only, and on the 28th to 30th the ball waits at the top (`useBallDrop`: the hook's calm state means "after" only from the 31st).

- **Rules.** A fourth place, `city` (clear weather, nothing falls; the sky's own hills are covered by marking `data-backdrop`, as the beach does). Three scenes beside `fireworks`: `ballDrop` (city, dusk or night), `banner` and `resolutions` (hills, any time), all on `event: newyear` and all `never: winterCoat`, so the party suit is always worn (`partySuit` now accepts hills and the city). Each has a centrepiece item that nothing else can have (`ballTower`, `yearBanner`, `resolutionBoard`, like `fireworks`). `yearGlasses` is an ordinary item, `chance` 0.4, needing only `event: newyear`. Shares: the ball and the fireworks are likelier on the 31st, the banner and resolutions on the 1st. `newYearOf(date)` is the year to put on things; `afterMidnight(date)` says whether to talk in plans or reports. `yarn check:scenes` has the new dates and scenes, six new rules, and a coverage check: each of the four scenes, and glasses both on and off, must turn up by chance on a New Year's night.
- **Midnight hook.** `useMidnight` also returns `left` (milliseconds to midnight at the last change of second), and works out its first state while rendering rather than in an effect. Without that the ball would be drawn at the bottom for one frame before the countdown said otherwise.
- **Ball drop.** `BallDrop.tsx` is all SVG and CSS: a skyline of two layers made by a seeded generator (so it is the same city each time; windows are a pattern, stretched with the window's width), a tower with three sets of screens that take turns to glow (three animations, not thirty-two), a pole, the year's numerals, a crowd, and the ball. The ball is 72 triangles in three sets that take turns to glitter, clipped to a circle, with a highlight and a soft glow; no filters. It slides down the pole with a CSS `translate` transition set from `useBallDrop`: each second it is sent where it will be a second from now, with a one-second linear transition, so it is smooth between the countdown's once-a-second updates and nothing runs per frame. It is `TRAVEL` (128px) from the top of the pole to the roof. Raised back up it takes 2.4s.
- **The tune.** The button runs `useBallDrop.toggle`, which starts `playTune` (`newYearTune.ts`) and also starts the countdown from "30.5s to midnight" by pretending it is that long before the next year. So the ball, the scoreboard, the cheer, the confetti and the finale are the ones the real midnight has, with the tune timed so that its last note, the chord, a pop and a cymbal-like shimmer begin as the ball lands. When the tune and the finale are over the pretence is dropped and the ball goes back to where it really is. The notes are the carol list's "Auld Lang Syne" (`songs.ts`) through `notesOf`, at 0.5s a beat, played twice: a music box (partials that die away), then horns (two saws a few cents apart through a lowpass that opens), bells and horns an octave down. A reverb (the carollers' hall), a compressor and no samples. Peak level measured in headless Chrome: 0.04 to 0.14 the first time through, about 0.2 the second, 0.6 at the landing; it doesn't clip. The caption in the button is the verse the first time and the chorus the second.
- **A wrong tune, fixed.** The carol list's "Auld Lang Syne" had an E in it (the tune is pentatonic: F G A C D) and a third line that was the wrong notes. Both are corrected, so the carollers now sing it right too. Checked against the standard F-major melody by writing out the notes.
- **Banner.** One SVG, 800 by 196: a cloth with swallowtail ends and a stitched border, two bunches of five balloons whose strings meet its ends, sparkles that twinkle, and the text on a `textLength` so it fits whatever font loads. The whole thing sways a little from its top edge. It is `min(700px, 58%)` wide, starting at the left edge of the page's content, and its top is 6px down: the band above the eyebrow is the only open sky, and it sat on the eyebrow before it was made smaller. Confetti (`Confetti.tsx`, 26 pieces, slow) falls behind it.
- **Resolutions.** `pickResolutions` takes four at random, in list order, from `plans` (December 31) or `reports` (January 1 and after); `resolutionLines` numbers the plans by position ("Resolution one: …") so a pick of the 2nd, 5th, 9th and 10th still reads one to four. `SceneStage` counts the character's `talk` phases (`spoken`; the first is the greeting) and gives the board `spoken - 1` lines to show. Each line is "typed" by a stepped `clip-path` animation. The board reserves room for four lines so it doesn't grow, and sits under the portrait.
- **Year glasses.** `Figure` takes a `year` and swaps its rectangular glasses for two red rings with four white-outlined red digits across them, the middle two over the eyes. They were gold at first and were hard to see by day. `Character` passes it through; `SceneStage` sets it when the visit has `yearGlasses`.
- **Fireworks with the year.** `lettering(year)` draws the year on a scratch canvas in a heavy font, samples every fifth pixel (a few hundred points) and returns where each spark must end up, as a fraction of the width. A `year` burst gives each spark the velocity that, with the drag, takes it to that place and no further, so the lettering opens out from a point. It is chosen about one rocket in five (two in five in the finale), no closer than 7s to the last, and is aimed at the open band above the heading and left of the portrait. The still picture for reduced motion has it in place.
- **Fireworks at the ball.** `Fireworks` has an `around` mode for the ball drop: no rockets, and while the show is the finale (the 15 seconds after the landing, real or from the button) a burst goes off every 0.2 to 0.5s at a random place within about 150px of where the ball lands (`BALL_SPOT`, which has to agree with the tower's place in `ball.module.scss`). It does nothing, not even fade the canvas, until then. The stage leaves it out by day and with reduced motion.
- **Countdown item.** `countdown` is an item (needs the event, `chance` 0.5 in December and 0 on January 1) and the fireworks and ball drop always have it. The stage runs `useMidnight` for any scene that has it except the ball drop, which has its own. Before the 31st there is no clock, so a "N days" scoreboard stands in (`daysToGo`). The resolutions board moved 40px right to leave the scoreboard's place clear.
- **Preview.** `/sceneBeta` lists scenes by an Occasion dropdown (the `group` of each scene; picking one also sets the date to a day it happens on if the date doesn't suit) and has Countdown and Year glasses controls.
- **The week after, occasion odds, occasion-only items.** `eventOf` now runs to January 7 (`NEW_YEAR_UNTIL`); the greeting says "Happy New Year!" to the 7th, and the resolution reports that count the days (`{day}` in `lines.ts`) say "Day 4" and so on from the date. A new fact, `group`, comes from the scene (a plain visit takes `seasonOf(date)`), and `Needs` can ask for it. `santaFlight`, the Santa and elf suits and hats now need `group: christmas` (they replaced `event: none`), and the party suit and hat, `yearGlasses` and `countdown` need `group: newyear`. So the carols on December 29 keep Christmas clothes, and the ball drop never has Santa. How often an occasion turns up is `OCCASION_CHANCE` (a function of the date per occasion): `pickScene` draws the occasion first (scaled down if two together pass 100%, leftovers to everyday), then a scene inside it by `share`, still never the same show twice in a row. New Year's scenes are `never: jacket` as well as the coat, because after January 6 the climate is mild. `yarn check:scenes` has January 3 and 8, rules that hold santa and party things to their own group, and a statistical check that the drawn share of each occasion on six dates is within 4 points of `OCCASION_CHANCE` (and zero in June).
- **Starting by itself.** On December 31 `useBallDrop` sets a timer for midnight minus `LAND` (and the 80ms `playTune` leads in by), by the scene's own clock. When it fires it skips if the visitor has pressed the button (`touched`), the tab is hidden, or it is over 3 seconds late (a throttled background timer); it makes an `AudioContext`, waits up to 0.4s for `resume()` (a browser that blocks sound leaves the promise waiting, so the wait is capped) and closes it unless it is `running`, so the tune can never start late after a click. This run, unlike the button's, leaves the clock alone (the ball's own minute-long drop carries on, and the tune lands with it at midnight), and nothing is reset after. While fixing this: the button's demo used to put the clock back to the scene's start when it ended (`reset` restarted from `visit.date`), so a visitor who pressed it saw the countdown go back by the time they had been on the page; `reset` now adds the time since the scene began. `pretend` became `clock: { date, demo }`.
- **The button's hint.** The ball drop's button is renamed "Bring in the New Year" and, until pressed once in a visit (`tried` in `SceneStage`, keyed by the run), has `.invite`: a 3.2s loop of a small hop (`translate`) and a ring (`::after`, `scale` and `opacity`), starting 1.5s after the scene appears. Hover and keyboard focus stop it, and `prefers-reduced-motion` removes both. Checked by sampling computed styles over time (hop and ring seen, none under reduced motion, none after a press) and a close-up of two frames. Not tried: whether the hop is too much on a real screen.
- **Checked** (Chrome, headless, `next dev` in a worktree of the branch; 1280px unless said): the ball drop in all three themes, the banner in Night and Light, the resolutions in Night and Twilight, the fireworks at Night; December 31 at 20:00 and January 1 at noon; the ball with the countdown from 23:59:20 and across a real midnight (it lands, the numerals light, the confetti falls); the button's whole run on both days (ball near the top at 3s, about half way at 15s, ten seconds left at 24s, the landing, and back to the top about 18s after the landing); the board with plans and with reports, in order, ending on the commit and the stash; the year in the fireworks, seen forming, holding and fading in a run of frames through a finale, and in the still picture; the glasses close up; reduced motion for the ball, banner and board (no confetti or sway, the board whole); 1000px and 1920px; `/home` with the date faked to December 31 fourteen times, which drew all four scenes, a plain visit and the carols; `yarn build` and `yarn lint` clean for these files; no console errors in any of them. The tune's level was measured through an analyser (peaks of 0.04 to 0.14 the first time through, about 0.2 the second, 0.6 at the landing, no clipping), not listened to. Not tried: Safari, Firefox, sound on a real device, a phone (scenes are off at 800px and narrower), a long run for memory, the frame rate on the tablet, a screen reader, the resolutions in Light, reduced motion for the ball while it moves (by the styles it has no transition and moves a second at a time).
- **Not done, on purpose.** The new effects (the confetti, the ball's glitter, the crowd, the screens) don't have a `usePerfOff` switch yet, because the recorder that provides it is still on `perf_recorder`. They should get one when the branches meet: `SWITCHES` in `config.ts`, honoured in `Confetti.tsx` and `BallDrop.tsx`.

## Vercel Analytics and Speed Insights (#34, #35)

- `<Analytics />` and `<SpeedInsights />` are in `app/layout.tsx`, from the packages' `/next` entry points, which report routes such as `/history/[company]` rather than each address.
- Both need the feature turned on in the Vercel dashboard. On Vercel the scripts load from generated paths, such as `/<hash>/script.js`. A local build asks for `/_vercel/...` instead, which returns 404 under `next start`; that is expected.
- `next dev` loads debug versions from `va.vercel-scripts.com` instead.
- Checked on a local production build: a page view is queued for each navigation, back included. Nothing can be checked as received until deployed.

## Production readiness (#10, #11, #12, #25, #26)

A review of the deployed site for SEO, accessibility, security and speed. One section per concern, in the order they were committed.

### Next.js 14.2.35

- Moved from 14.0.4, the last release of the 14 line. `yarn audit` went from 108 findings to 97. Every `next` advisory still listed needs 15.5.x, and the rest are build tools (`tar`, `postcss`, `@babel/runtime`).
- Going to 15 would touch the back/forward replay in `PageTransitions`, which relies on Next 14 internals, so it was left for its own change.
- Checked on a production build in headless Chrome: link navigation, back and forward (including two back steps), theme cookie, no console errors.

### Search and sharing metadata (#10)

- `utils/site.ts` holds the site address, the current headline (taken from the work history, so it never goes stale), `describe()` for descriptions of at most 160 characters, and `pagePaths`, the list of indexable pages.
- The address comes from `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel provides at build time, so previews and local builds still point at the real site. Without it, it falls back to the live address.
- `layout.tsx` sets `metadataBase`, a title template (`%s | Deuvarney`) and the default Open Graph and Twitter tags. Each page sets a short title, a description and `alternates.canonical`. The homepage uses an absolute title with the headline.
- `/` stays a 307 to `/home`; `/home` is the canonical address. A permanent redirect would be cached by browsers for good, which makes it hard to move the homepage to `/` later.
- `sitemap.ts` is built from `pagePaths` (so from the work history), with no modified dates. `robots.ts` allows everything and names the sitemap. `/contactBeta` and the `*Beta` prototypes carry `noindex`, which only works if crawlers may read them, so they are not disallowed.
- `manifest.ts` serves `/manifest.webmanifest`, in twilight colors, with the two Android icons moved from `src/app` (where nothing served them) to `public/`. The unfinished `src/app/site.webmanifest` is the owner's and was left alone; it can go.
- The preview card is drawn by `app/socialImage.tsx` with `next/og` and used by `opengraph-image.tsx` and `twitter-image.tsx`. It is static: generated at build, and uses the current role.
- `generateViewport` reads the theme cookie for `theme-color` and `color-scheme`.
- The homepage has `Person` structured data. The profile links are shared with both contact pages through `utils/contactInfo.ts`.
- The homepage `h1` now holds a screen-reader-only line with the name and role. The rotating words stay as decoration (`aria-hidden`), so search engines and screen readers no longer get a random adjective.
- Checked on a production build: `/robots.txt`, `/sitemap.xml` (every company and role), `/manifest.webmanifest`, the head tags of every page type, the JSON-LD, the preview image (viewed), and `noindex` on the unlinked pages. Nothing can be checked as indexed or previewed until deployed.

### Security headers and caching (#11)

- `next.config.js` sends `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN` and a content policy with `frame-ancestors 'self'`, `base-uri`, `form-action` and `object-src` on every response. It has no script rules: Next's inline scripts and the Vercel analytics would need a per-request nonce, which would also turn the static pages dynamic. `poweredByHeader` is off. Vercel already sends HSTS.
- **First version used `DENY` and `frame-ancestors 'none'`.** That blocked the contact page's artwork, because an `<object>` is a frame and the SVG itself carried the header. Found by listening for the console's "Framing ... violates" message while loading every page, and fixed by allowing the site's own address.
- Pictures in `public/` get `max-age=1 day` with a week of stale-while-revalidate. Their names don't change when the picture does, so they can't be cached for good. `_next/static` keeps Next's immutable year, and the rule skips `_next/`. Locally that was 0 before.
- `minimumCacheTTL` is a day (it was a minute), so resized pictures last as long.
- `dangerouslyAllowSVG` now comes with the content policy Next recommends for it. The unused `placehold.co` remote pattern is gone.
- Checked on a production build with `curl -I` on a page, a public picture (flat and in a folder), `_next/static` CSS and font, `_next/image`, and the icon routes; and in Chrome on every page type for policy violations. The only ones left are the two `/_vercel/` scripts, which don't exist outside Vercel.

### Accessibility and error pages (#11)

- **Skip link.** First in `layout.tsx`, hidden until focused, and jumps to `#main`. Every page's `<main>` has `id="main"`. It is a plain `<a>`, so `PageTransitions` leaves it to the browser. The prototype pages (`*Beta`) have no `<main>`, so it does nothing there.
- **`color-scheme`.** Set on `html` (`dark`, or `light` when the body has the light theme class, via `:has()`), because the root element decides the scroll bar and form controls and the theme class is on the body. The server sets the matching `<meta>` and the theme button keeps it current.
- **Focus.** A fallback ring in the accent color for links, buttons and summaries that have none of their own; component rules still win (the zero-specificity `:where()`).
- **Contrast.** `prefers-contrast: more` strengthens `--border` and makes `--muted` the full text color. Forced-colors mode was looked at in Chrome and the existing borders already carry it, so nothing was added.
- **Smaller fixes.** The theme button says which theme is showing ("Switch theme, now Twilight Mode"). Links that open a new tab say so to screen readers (`ui.srOnly`). Titles use `text-wrap: balance` and the lead paragraph `pretty`.
- **Error pages.** `error.tsx` keeps the header and theme and offers "Try again"; `global-error.tsx` is the last resort when the layout itself breaks, so it uses plain inline styles and the twilight colors.
- Checked in headless Chrome on a production build: Tab then Enter on every page type (focus and `#main`), the three themes' `color-scheme`, the skip link and focus ring (screenshots), forced-colors and more-contrast emulation (screenshots), and a deliberately throwing page, only in the scratch copy, giving a 500 with the styled page. A real screen reader wasn't used.

### Smaller pictures (#11, #25)

- Three files were far larger than their use: the St. John's photo (1371 KB to 260 KB, same file name, re-encoded as a progressive JPEG), the Gathr tile (1227 KB PNG to 64 KB WebP) and the MDA tile (898 KB GIF to 163 KB WebP). The tiles were also cut to 1600px wide, since they are shown about 420px wide. The data in `workHistory.ts` points at the new files and the old ones are deleted.
- The MDA GIF turned out to be a single frame, not an animation.
- Checked side by side against the originals at display size: no visible difference.
- Tiles already went through `next/image`, so visitors were getting resized WebP; the gain there is mostly a lighter repository and less work for the image optimizer. The photo mattered more; see the next section.
- The made-with-sharp script isn't in the repository. Re-encoding a picture later: JPEG quality 78 (mozjpeg, progressive), WebP quality 86.

### Banner pictures through `next/image` (#25, #11)

- The banner photo was a CSS background that a script fetched after the page loaded (`new Image()` in an effect), so the browser could not find it in the page, every screen got the original file and nothing sized it. `ParallaxImage` now renders a `next/image` with `fill`, `sizes="100vw"`, `object-fit: cover` and `object-position` from the same focus value.
- Company, role and education banners pass `priority`: the server page has a preload link and `fetchpriority="high"` for it.
- Same behavior as before, on purpose: the fade-in (`data-loaded`, driven by the image's load event, and a check on mount for a picture that finished before the page was interactive), the parallax, the night-mode grayscale and its hover (the global rule already covers `img`), and the picture gliding with its banner between pages.
- Bytes the banner picture cost at 1200px wide: education 1371 KB to 146 KB, AOL 252 KB to 80 KB, Lessard Design 216 KB to 96 KB, MicroStrategy 149 KB to 64 KB. At 390px, education is 52 KB.
- Checked in Chrome against screenshots of the earlier build: six banners (education, three companies, Lessard, a role), three themes, 1200px and 390px, 36 pairs. Mean difference 1 to 4 out of 255, from recompression only; crop and position match. Also: the preload and `fetchpriority` in the server HTML, the parallax moving 72px after 300px of scrolling, fade state, grayscale and hover in the dark theme, link navigation and back/forward.
- Not measured: whether the largest-contentful-paint time improved. The fade starts after the page is interactive, so the picture still appears then. Speed Insights (#35) will show it.
- Not done from #25: placeholders while loading, and sizes for the project and logo images.

### Build key for pictures

- `next.config.js` makes a random 8-character key for each build and exposes it as `NEXT_PUBLIC_BUILD_KEY`. `utils/asset.ts` adds it to a picture's address: `/avatarPic1.jpeg?v=3fa9c1d2`. It is used where pictures are drawn: the homepage, projects, history, role pages, the banner (photo, logo and tile) and the contact artwork.
- Because the address changes with every build, a picture asked for with `?v=` is cached for a year and marked immutable (a `has: query v` header rule), and a replaced picture appears right after a deployment. Plain addresses (the structured data, the manifest icons) keep the one-day cache.
- **Next loads the config file several times in one build**, and the server and browser code were compiled with different random keys (found by comparing the key in the server HTML and in a browser chunk). The first load now stores the key in `process.env.BUILD_KEY` and later loads reuse it. Setting `BUILD_KEY` yourself fixes the key.
- The generated icons and `favicon.ico` are left out of the picture cache rules. Next sets their caching itself, and a second `Cache-Control` header was appearing next to it.
- Cost: every deployment changes every picture's address, so visitors download the pictures again after each deployment. The alternative, a key from each file's contents, would only refetch pictures that changed; say if that is preferred.
- Checked on a production build: the same key in the server HTML, a browser chunk and the server bundles; a different key on a second and a third build; every picture request on four page types has the key and answers 200 (the contact artwork's too); the `Cache-Control` of versioned, plain, icon and favicon addresses (one header each); the full 108-check sweep, banner behavior and the contact artwork again.

### Tried but not shipped (#69 and others)

- **Static pages.** In a scratch copy, removing the cookie read from `layout.tsx` and adding `generateStaticParams` to the company and role pages made every route static except `/contact`. Responses changed from `no-store` to `s-maxage=31536000, stale-while-revalidate`; unknown companies still gave 404. What it needs before shipping is a theme applied before the first paint and a theme provider that starts from the cookie, so there is no flash and no hydration warning. Written up in #69.
- **Ideas left as issues, not built:** scroll-driven reveal (#71), native `<details>` for project info (#72), a popover mobile menu (#70), `content-visibility` (#65), a pause control for the sky (#67), CI (#73), and the Next 15.5 upgrade (#68). A service worker was judged not worth it (#66).
- **Checking the whole branch:** 108 page checks (nine page types, 320, 390 and 1200px, three themes, plus reduced motion): no sideways scroll, one `h1` and one `main` each, no console or hydration errors, no banner left invisible. Lint warnings are unchanged at 11, all in files this work didn't add.

## How changes were checked

There are no automated tests yet (#24), so these were throwaway scripts driving headless Chrome through its DevTools protocol.

- **Build without disturbing the dev server:** copy `src`, `public`, the config files and `node_modules` elsewhere, leave out unfinished folders under `src/app`, and run `node_modules/.bin/next build` there.
- **A moment in an animation:** pause `document.getAnimations()` and set `currentTime`, then take a screenshot.
- **Things on a timer or a loop:** raise `playbackRate` and read the text a few times.
- **Phone-over-network behavior:** open the dev server by the computer's network address, not `localhost`.
- **Copy:** use real mouse events. Headless Chrome refuses the older copy command for scripted clicks. Capture the `copy` event and cancel it, so the real clipboard isn't touched.
- **Several scripts at once:** give each its own debugging port. Shared ports mixed up their results.
- **Timings:** runs vary. Don't claim a speed-up smaller than the spread between repeated runs.
- **Cached route types:** after deleting a route, `tsc` can fail on `.next/types`. Delete that route's folder there.
