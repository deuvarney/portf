---
name: portfolio-design
description: Design style, motion system and past decisions for this portfolio site. Use before adding or changing any page, component, style, animation or page transition.
---

# Portfolio design guide

## Direction

Modern and creative. Animation is part of the point of the site, but it should respond to what the visitor does and never get in the way of reading.

### Decisions already made

Don't revisit these unless the owner brings them up.

- **Accent is sky blue.** A brown/orange palette was tried and disliked.
- **Clicking the name in the header** sends its dot hopping along the letters, then bouncing past the end like a basketball before it returns (`components/Appbar/Wordmark`).
- **Each theme is a time of day:** Light, Twilight (default), Dark ("night").
- **Night mode shows images in grayscale until hovered** or their link is focused. A flashlight effect may follow (#19).
- **Keep the homepage effects:** the rotating words after "Hi There, I am" and the tilting avatar.
- **The moving background beams are gone from the homepage.** At night, comets in the same colors replace them.
- **Projects use the animated SVG artwork**, not static screenshots.
- **Company logos, the school logo and the Lessard Design logo stay.** Lessard's banner shows both its long and square logos; whether to drop the long one is open (#27).
- **The phone number is a deliberate stand-in.** Don't "fix" it.
- **The contact page has two versions** while the new one is on trial. See "Contact page" below.
- Company page: "About the company" comes first, then roles as a timeline, with the current role more prominent.
- Award year chips look different from skill chips. Chips are labels: no pointer cursor.
- **Linked cards and headings say so without hover**, with a `ui.openCue` pill ("View role", "View company"). The timeline logo opens its company too.
- Primary actions (Send email, Call, View my work, Try it) are filled blue. Secondary ones (Copy, Code) are outlined.

## Homepage sky

`app/home/sky` draws the time of day behind the top section only. All scenes are in the page at once, and CSS picks by the theme class on `body`, so a theme change is a transition.

| Theme | Scene |
| --- | --- |
| Light | White-hot sun with a ring of glow, turning beams and a lens flare that sweeps across the sky; drifting clouds that turn gold on the side near it; a few loose birds |
| Twilight | Sun half set behind the hills with a pulsing red-orange glow and sunbeams, sunlit clouds at three depths, birds migrating in a V, first stars |
| Dark | Cratered moon turning and going through its phases, stars, comets, an owl in each of two trees |

- Only the hills are in the server's page. The rest is drawn when the browser is idle and any scene has been chosen, and the sun or moon then comes in from the right (`useArrival`).
- The sun's light (sunset glow, daytime beams and flare) appears after it has arrived, on load and on theme change.
- On load the sun or moon takes 2.5s to arrive; quicker looked jumpy.
- The lens flare stays slow and soft. A faster, stronger one was too much.
- Keep the daytime and sunset birds low in the sky. Near the top they looked too high.
- The sky keeps running when scrolled: the page is too short for pausing it to matter.
- The sky colors are the theme's `--sky-1..3`. The sunset sky stays blue, with red only around the sun and along the horizon. The sun, moon, clouds, sunset glow, owl eyes and comets are artwork, so they use hex values.
- The sun and moon sit toward the right, partly over the avatar's column, so the hero has extra top padding to keep them clear of it.
- Sunset clouds: far ones are small, slow and low; near ones big, quicker and higher. Their color depends on how close they are to the sun.
- The suns are made of light, not shapes: no drawn flames, spikes or surface squiggles. Those looked childish next to the other skies.
- The setting sun has to read as a sun, not a moon: hot colors, strong light around it and no surface detail.
- The moon's shadow leans 30 degrees (`TILT` in `Moon.tsx`), lit side down toward where the sun set.
- Birds flap with jointed wings: the body stays level while each wing swings, its tip a moment behind. Don't squash or tilt the whole bird to fake it.
- The sun and moon travel in an arc between themes: the sun sets, the moon rises, then the sun comes back up.
- Scrolling gives a faint parallax. At twilight the sun moves with the far hills, or it would sink out of sight.
- A hidden scene sets `--play: paused` so it stops animating. Turn it to `running` in the theme that shows it.
- Don't animate `opacity` on a layer that themes hide with `opacity: 0`: the animation wins. Animate a child.
- The hero has extra bottom padding (`--horizon`) for the hills and trees, so they never sit behind text.

## Scenes and the character

`app/home/scenes` adds things on top of the sky (#47). `/sceneBeta` plays any scene, weather, outfit or date.

**`rules.ts` decides what may appear. Put new conditions there, not in components.**

- A visit is a few facts: place, weather, climate, ground, time of day (the theme) and occasion (the date).
- A **scene** is what the visit is about and where it takes place. **Items** are everything in it: clothes, hats, props and passers-by.
- Every item says what it needs. A scene can override that with `always` and `never`; `never` wins.
- A scene's date and time limits always hold, even when it is asked for by name.
- Clothes and hats are separate, so the place picks the clothes and the occasion picks the hat.
- After changing the rules, run `yarn check:scenes`, and add a line there for any new thing that must never happen.

| Scene | Place | When |
| --- | --- | --- |
| A plain visit | hills | Always |
| Northern lights | hills | Night, **never over the holidays** |
| Tropical Christmas: a whistled "O Christmas Tree" and a palm in lights | beach | December up to the 25th, Twilight and Night |
| North Pole: mountains, the pole, Santa's workshop, a reindeer | North Pole | December and up to January 6 |
| Carols by the tree: a big lit tree, presents and three carollers | hills | December and up to January 6 |
| New Year's fireworks, some spelling the year, with a countdown on December 31 | hills | December 28 to January 7, Twilight and Night |
| The ball drop: a city, a tower and a glittering ball, with "Auld Lang Syne" on a button | city | December 28 to January 7, Twilight and Night |
| The big banner: "Happy New Year 2027" held up by balloons, with confetti | hills | December 28 to January 7 |
| Resolutions: the character reads out computer resolutions, a terminal board fills in | hills | December 28 to January 7 |

Keep one big effect to a scene: the northern lights over the North Pole was too much.

- **Bare hills stay ordinary.** The snowman, cabin, signpost, candy canes and Flurry need snow on the ground. A clear holiday visit has the clothes, the greeting and perhaps Santa.
- **The lens flare is left out of every scene from December 1 to January 6.** The sun, its glow and its beams stay.
- **Carols by the tree** always has snow falling and lying, and **no owls or birds**: they aren't part of Christmas there. The character comes out to look, leaves and is back about 20 seconds later, greeting only the first time. Santa goes by at random times, more than once.
- **The carollers sing only when "Listen" is pressed**, one carol of about 15 seconds each press, in turn from a random starting point. A new carol needs a vowel for every note and lines short enough for the button (36 characters at most). The button then shows the words, a line at a time. Carols are traditional, public domain ones (`songs.ts`), synthesized, with no recordings: the voices sing vowels, not words.
- **Weather:** it snows on some holiday visits to the hills (most on December 24 and 25, always at the Christmas tree), usually at the North Pole, never on the beach. Snow lies on the ground too, and the birds stay down.
- **Occasions** (`Group` in `rules.ts`: `everyday`, `christmas`, `newyear`) say what a visit is about, and it is a fact (`facts.group`): a scene has its own, and a plain visit goes by the date (`seasonOf`: Christmas to December 27, New Year's from the 28th to January 7). **Things that belong to an occasion say so in `needs.group`**, so they can't turn up in another's visit: Santa in the sky, the Santa and elf suits and hats are `christmas`; the party suit and hat, the year glasses and the scoreboard are `newyear`. A new occasion-only item follows the same rule.
- **How often an occasion's scenes come up** is `OCCASION_CHANCE` in `rules.ts`, one function of the date per occasion: the share of visits, from 0 to 1, that are one of its scenes whenever one fits. The rest are everyday. The numbers to turn: Christmas goes from 50% on December 1 to 85% on the 25th, 50% until the 27th, then 12% (to January 1) and 25% (to January 7) while New Year's has the stage; New Year's goes 50, 60, 70, 85% on December 28 to 31, 80% on January 1, then fades from 55% on the 2nd to 15% on the 7th. If two come to more than 100% they are scaled down. Within an occasion the scenes still go by their own `share`.
- **New Year's** (`eventOf` in `rules.ts`, December 28 to January 7; `NEW_YEAR_FROM`, `NEW_YEAR_UNTIL`) is a fact of its own, partly inside the holidays. The Santa and elf costumes are put away in its scenes (not in a Christmas scene, such as the carols, that turns up in the same week), and the character wears the party suit and hat. (Jackets and winter coats are `never` in its scenes, so the party suit is always worn there.) The fireworks scene has clear skies, no birds and the owls stay; its fireworks are the scene's own, never turning up elsewhere. All four New Year's scenes (`NEW_YEAR_SCENES`) wear the party suit, and each has a centrepiece that is its own (`fireworks`, `ballTower`, `yearBanner`, `resolutionBoard`).
- **Fireworks** (`scenes/Fireworks.tsx`) are one canvas over the sky: rockets climb and burst into peonies, rings and gold willows, and now and then into the year itself: the digits are sampled from a scratch canvas and each spark flies to its own place in them (about one burst in five, at least 7s apart, in the open band above the heading and left of the portrait, which would hide it). They need Twilight or Night, and a switch to Light takes them away. How busy they are follows the countdown (`useMidnight.ts`): calm on the day, busier in the last minute, a 15 second finale at midnight, then calm. Nothing is drawn while the sky is off screen or the tab is hidden. Reduced motion gets one still picture of bursts. They are silent: sound plays only when asked for.
- **The countdown** is a flat dark scoreboard at the bottom of the hero, with no hover and no pointer: it is not a button (#79). It counts down to local midnight by the visitor's clock, then down to 10 as big numbers, says "Happy New Year!" for 5 seconds and goes. It is a `role="timer"` with a fixed label, so it isn't read out every second. It shows only on December 31. `/sceneBeta` has an "At" time to start it from just before midnight.
- **The year** is `newYearOf(date)` (the one that begins at midnight, so 2027 from December 31, 2026 to January 1, 2027), never written into a component. The banner, the lettering in the fireworks, the glasses, the numerals on the tower and the board all take it.
- **The ball drop** (`BallDrop.tsx`, `useBallDrop.ts`) is a city in place of the hills (`place: 'city'`, clear weather, no snow, no birds), with a tower, a pole, a ball of three sets of triangles that take turns to glitter, and a crowd. From the 28th to the 30th the ball waits at the top of the pole. **When it lands, fireworks go off close about it** for the length of the finale (`Fireworks` with `around`, at `BALL_SPOT`; none by day or with reduced motion). On December 31 it drops over the last 60 seconds before the visitor's midnight, with the countdown; from January 1 it is on the roof with the year's numerals lit. **"Bring in the New Year"** (the button) plays "Auld Lang Syne" and drops the ball in time with it, to land on the last note (about 30s), whatever the day, then the ball goes back. The tune is `songs.ts` ("Auld Lang Syne", the same one the carollers sing; the notes follow the standard pentatonic melody, F G A C D, with no E) played by `newYearTune.ts`: a music box the first time through, horns and bells the second, then a chord, a pop and a shimmer. Burns's words and the tune are out of copyright. It is silent until pressed. **On December 31 it starts by itself** at midnight minus the tune's length (`useBallDrop`), leaving the ball's real clock alone; it never starts if the visitor has pressed the button, the tab is hidden or woke late (over 3s), or the browser keeps the page's audio suspended (a context that isn't `running` within 0.4s is closed, not played late). **The button hints that it can be pressed**: it hops now and then and a ring spreads from it (`.invite` in `scenes.module.scss`) until it has been pressed once in that visit; still while hovered or focused, and off under reduced motion.
- **The big banner** (`YearBanner.tsx`) hangs in the open sky above the heading, from the left edge of the page's content, on two bunches of balloons that bob while the cloth sways. It never goes lower: below it is the text. Slow confetti falls behind it.
- **Resolutions** (`lines.ts`: `plans`, `reports`) are picked four at a time, in the order listed, and said one after another (they aren't shuffled). The terminal board (`ResolutionBoard.tsx`) writes each one as the character gets to it, which it counts from the `talk` phases (the greeting is the first). **Up to December 31 they are plans** ("Resolution one: …", `[ ]`), **from January 1 they are reports** ("Inbox zero lasted until 12:01 a.m.", `[x]`, `[!]` or `[~]`), and each ends with a commit or a stash. Keep them funny, about computers and about the owner's trade, and never about real people or health.
- **The year glasses** (`yearGlasses`, `year` on `Figure`): on about two in five visits on New Year's days the character wears party glasses whose frames are the digits, in place of its own. **They are red with a white outline**, because gold vanished against the day sky. They are an item, so they can turn up on any scene on those days.
- **The scoreboard** is the `countdown` item: always on the fireworks and the ball drop, on about half of visits to the banner and resolutions, from December 28 to 31. On the 31st it is the clock; before it, "4 days" to "2 days" (`daysToGo`), by the calendar. From January 1 there is nothing to count. After the night the ball rests on the roof, and the greeting stays "Happy New Year!" to January 7.
- **`/sceneBeta` sorts its scenes by occasion** (`group` on each scene in `rules.ts`: Everyday, Christmas, New Year's). Choosing one lists only its scenes, and moves the date to one it happens on if the date doesn't suit it. A new scene needs a `group`.
- **Confetti** (`Confetti.tsx`) is CSS only, a few dozen pieces that fall, drift and tumble. It is gone with reduced motion. It falls when the ball lands, for 15s, and slowly behind the banner.
- **Santa flies over** at Twilight and Night, December 1 to 25, likelier each day, on any scene that draws him. He is silent. On a plain visit the character can't believe he is real.
- **Flurry** is an original snowman who comes to life on about a third of holiday visits with snow on the ground, standing in for the ordinary one. He leans, turns, waves, taps his head and talks, but never over the character.
- **A scene somewhere else has to look like it all the way through:** its own ground and horizon in place of the hills and owl trees, clothes that suit it, and large centrepieces (the palm is about twice the character's height).
- **The character** (`sky/Character.tsx`) is a cartoon of the owner. It walks in, says a few lines and leaves; only at the Christmas tree does it come back. The jokes are part of the design. Over the holidays **the first thing it says is always a greeting** (`greeting` in `lines.ts`).
- It walks **behind** the trees: put anything that stands on the hill in the sky's `[data-scene-slot]`, not over the sky. The trees are wide, so keep things that matter clear of them.
- It waits while a nudge is showing, and until its spot is on screen.
- Scenes **load only after the page has loaded and the browser is idle** (`SceneLoader`).
- **Nothing should appear only to be taken away.** Where a scene is coming, the sun, moon and the rest of the sky wait until it is drawn (4s at most), and trees, owls and birds then show only if the rules allow them.
- Scene extras are **left off windows 800px and narrower**, and aren't downloaded there. Don't spend effort making them work on phones.
- Sound plays only when asked for, with a button. **One exception, asked for by the owner:** on December 31 the ball drop's tune starts itself 30.5 seconds before the visitor's midnight, so it lands with the real ball, and only if the scene is showing, the tab is visible and the browser already lets the page make a sound; otherwise it stays silent. Don't add others.
- Art is original: our own snowman rather than Frosty, no red-nosed reindeer, no branding from the ad that inspired the palm.

## Nudges

`components/Nudge` brings an element to life to get it noticed: eyes, a move and a line in a speech bubble. It is used by the theme button, on the homepage only, and by "Try it" on the classic contact page.

- The tone is a character that knows it is on a website, funny and a little annoying. The lines are part of the design.
- One appearance per visit, with four acts: peek, swing, slump and an aggressive shake.
- The theme button starts on the second visit, keeps that order and stops for good after the fourth.
- "Try it" starts on the first, 8s in, because many people open the contact page only once. It never runs out: acts come in random order, never the same one twice running.
- Using the element, the close button or Escape ends either one for good.
- Holding the element for 3s is a hidden way to start over. It must not also count as a click.
- "A little annoying" has limits: it never blocks the page, dodges only once and only from a mouse, and gives up after 12s.
- Reduced motion keeps the eyes and the bubble, with nothing moving.
- Only one nudge performs at a time.
- To reuse it, wrap the element in `<Nudge id acts>`. An act without a `move` gets a random one; `order="random"` shuffles the lines. Elements wider than 80px tilt and swell less.
- The lines are in `components/Appbar/themeNudge.ts` and `app/contact/inviteNudge.ts`. Each target keeps its own memory.

## Upcoming page

`/upcoming` lists what is planned (`app/upcoming/items.ts`, drawn by `page.tsx`). It is unlinked, unindexed and written by hand.

- When a "Follow-up" issue is opened, add a line for it. When the change is merged, remove the line.
- Before adding or keeping a line, check the issue's ticked boxes and the code, and list only what is left. Keep the title short and put what is left under it as `details` (they draw as a tree). Say what is already done in a detail that starts "Already done:", not in the title. A finished parent issue gets no line.
- Put it in the group that fits. "Friendlier for visitors" is for anything that makes the site easier to read, understand or use.
- One line is the issue number and a plain-words title, with a few short points under it when there is more than one thing to do.
- Keep it in the site's voice, but never promise dates.

## Theming

- Tokens are set on `body` in `globals.css`: `--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--muted`, `--accent`, `--on-accent`, `--sky-1..3` (combined as `--sky`). Use tokens, not hex values. The banner's white-on-dark overlay is the exception, since it sits on a photo.
- The theme is stored in the `theme` cookie, rendered server-side as `app-theme-<name>` on `body`, and cycled by the header button.
- Colors are registered with `@property` so they fade on theme change. A new color token needs an `@property` rule and a `transition` entry, or it will snap.
- Tailwind's `dark:` is tied to the app theme (Dark and Twilight), not the operating system.
- The MUI theme's primary color in `components/AppHeaders` must match `--accent`.

## Layout and components

- Fonts: Space Grotesk for headings (`--font-heading`), Inter for body text (`--font-body`).
- Build from `styles/ui.module.scss`: `page`, `pageTitle`, `lead`, `section`, `sectionTitle`, `eyebrow`, `card`, `cardLink`, `cardTitle`, `body`, `list`, `grid`, `actions`, `button`, `buttonPrimary`, `logo`.
- `Chips` renders tag lists (`variant="year"` for years). `RoleCard` renders a role. `Banner` is the photo header; company and role pages use `CompanyBanner`.
- Content width is 1120px with 20px side padding. Check 320px, 390px and 1200px.
- Look up companies and roles with `findCompany`, `findRole`, `isCurrentRole` and `skillsOf` from `utils/workHistory`.

## Motion

Every animation must be off, or instant, under `prefers-reduced-motion: reduce`. In scripts use `prefersReducedMotion()` from `utils/browserUtils`. The shared easing is `var(--ease-out)`.

| Want | Do |
| --- | --- |
| Intro content to fade up on load | `data-enter="1"` to `"5"`; the number sets the order |
| A card or section to fade in when scrolled to (and on load) | `data-reveal` |
| An element to glide between two pages | `data-morph={morphKey.x(...)}` on both |
| Button hover and press feedback | use `ui.button` or `ui.buttonPrimary` |
| Banner parallax and photo fade-in | use `Banner` |

### Page transitions

`components/PageTransitions` uses the View Transitions API for link clicks and for back/forward. Today it carries: company logo (history, company, role), company and role titles, the banner photo within a company, and featured project images (home to case study).

- Add new kinds of key to `utils/morph.ts`. A key must be unique within a page.
- A title that glides needs `width: fit-content`, or it stretches.
- A gliding logo must be the same square tile on both pages (56px, white, 14px radius, `object-fit: contain`).
- The "Experience" breadcrumb links to `/history#<company>` so the logo has somewhere to land.
- Back/forward holds back the `popstate` event and replays it inside the transition. This depends on Next.js 14 internals; revisit on upgrade (#12).

## Contact page

`/contact` shows the classic page, with a "Try it" invitation. Opting in sets the `contact-version` cookie, and the server then renders the new page there, with "Switch back to classic". `/contactBeta` is the new page on its own, unlinked and not indexed. Keep both versions working until the owner drops the classic one.

The new page (`app/contactBeta`) is four panels, one open at a time: side by side on wide screens, stacked to fill the screen on phones (700px and below).

- All four stay visible. Don't turn it back into a carousel that hides options.
- An open panel has: artwork behind (`PanelArt`), a looping animated picture (`Hero`), then a line, the address and two buttons.
- Buttons have a payoff: the envelope takes off, the phone rings, "Copied!" is stamped on the panel.
- **The jokes are part of the design.** Panel lines are in `lines.ts`, bubble and delivery text in `chatter.ts`.
- LinkedIn's two people are drawn in code with random looks (`People.tsx`), and change each round.
- Each artwork has a wide file and a tall one for phones (`public/*_animated_background.svg`, `public/*_portrait_background.svg`). Changing one doesn't change the other.

Animation notes:

- The envelope's parts share one 9s loop. `SEALED` in `Hero.tsx` must match the point in `hero.module.scss` where it is sealed, because "Send email" skips to it.
- The envelope flies a percentage of the panel's width, so its stage spans the panel. Don't switch it back to `cqw`.
- A `Bubble` takes its next line on `animationiteration`, so its keyframes must start invisible.
- Artwork is an `<object>`, not an `<img>`, so its built-in SVG animation can be paused for reduced motion.

## Search, sharing and metadata

- Titles are short: the root template in `app/layout.tsx` adds "| Deuvarney". Only the homepage uses an absolute title, with the headline from `utils/site.ts`.
- Every indexable page sets a description and `alternates.canonical`. Descriptions are at most 160 characters; use `describe()` for long text.
- A new indexable page goes into `pagePaths` in `utils/site.ts`, which feeds the sitemap. Company and role pages are added from the work history by themselves.
- Every unlinked or prototype page (`*Beta`) sets `robots: { index: false }`. Never disallow them in `robots.ts`: crawlers must be able to read the `noindex`.
- `/` is a temporary redirect to `/home`, on purpose, so the homepage can still move.
- The link preview card is drawn in `app/socialImage.tsx` (twilight sky, setting sun, name, current role). Restyle it there, not in the two image files.
- The site address comes from Vercel's production domain (`utils/site.ts`). Don't write the domain in components.
- The homepage heading has a screen-reader-only line with the name and role; the rotating words are `aria-hidden` decoration.
- `generateViewport` sets `theme-color` and `color-scheme` from the theme cookie. A new theme needs its color in `constants/themes.ts`.
- Use `ui.srOnly` for text that is only for screen readers and search engines.

## Accessibility basics

- Every page has one `<main id="main">`: the skip link in `layout.tsx` depends on it.
- A link that opens a new tab ends with `<span className={ui.srOnly}> (opens in a new tab)</span>`.
- `color-scheme` is set on `html` (a new theme that is light needs a `:has()` rule next to the light one). The body is the wrong place: it doesn't change the scroll bars.
- Elements with no focus style of their own get the accent ring from `globals.css`. Give a component its own `:focus-visible` only when it needs a different one.
- `prefers-contrast: more` is handled by tokens. A new color token should survive it.
- `error.tsx` and `global-error.tsx` are the failure pages. The second can't use the theme or the stylesheets, so keep it plain.
- Still open: a visible way to pause the sky and the rotating words (#67).

## Header name

Clicking it plays `components/Appbar/Wordmark`: the dot leaps back to the "D", hops along the letters (each dips and flashes the accent), takes five shrinking bounces past the end and rolls home. Timings are the constants and the `bounces` list at the top of the file. Check 320px: the bounces must not reach the header buttons.

## Traps that have already caught us

Each of these broke something once.

- `html, body` use `overflow-x: clip`. `hidden` silently breaks the sticky header and `position: sticky`.
- To lock page scroll, lock `html`. Locking `body` (MUI's default) doesn't stop the page and unsticks the header, which also makes closing a menu jump to the top. The mobile menu sets `disableScrollLock` and locks in CSS.
- A hidden `[data-reveal]` element waits at the same offset its animation starts from. Otherwise an item at the screen edge loops between shown and hidden.
- Elements with an `id` are link targets: they fade without moving on load, so anchor links land correctly.
- An element can't glide while its entrance animation holds it invisible; `PageTransitions` strips the animation from targets.
- In a list with chips inside, style the items with `> li`, or chip `<li>`s inherit the styles.
- The global `*` reset has no specificity, so class rules don't need `!important`. Use it only to beat another class or MUI.
- `Banner` uses `min-height` so long titles on phones aren't clipped.
- The banner picture is a `next/image` inside the parallax `div`, not a CSS background. Give a banner `priority` when it is the first thing on the page, and keep the load-event fade: a picture that finished before hydration needs the check on mount.
- Compress pictures before adding them: JPEG quality 78 (progressive) or WebP quality 86, at most 1600px wide for tiles. Nothing in `public/` should be over about 300 KB.
- An element has one `animation`. Put a looping effect on a child of anything with `data-enter` or `data-reveal`.
- `navigator.clipboard` doesn't exist over plain `http` on a network address (testing from a phone). Copy with `saveToClipboard`, which falls back.
- Chrome keeps the `cqw` values in a moving `translate` or `transform` from when the animation started. If the container is still growing, the distance stays short. Use a percentage of the moving element instead.
- Computed styles showed the right distance while the screen didn't. Check motion with screenshots taken during normal playback.
- In a CSS module, one class name used for two things styles both. `.phone` on the handset and on the box around it made the two shake on top of each other.

- The security headers in `next.config.js` allow framing by the site itself (`SAMEORIGIN`, `frame-ancestors 'self'`). An `<object>` is a frame, so `DENY` hides the contact page's artwork. After touching headers, load `/contactBeta` and watch the console for "Framing ... violates".
- Draw every picture in `public/` with `asset()` from `utils/asset.ts`. It adds this build's random key, which lets browsers keep the picture for a year and still get a replaced one after a deployment. A picture drawn without it is cached for a day, so a replacement can look old for that long. Don't use it for addresses given to other sites.
- The build key must be the same on the server and in the browser. `next.config.js` keeps it in `process.env.BUILD_KEY` because Next loads the file more than once per build.

## Checking a change

There are no automated tests yet (#24). `docs/test-cases.md` lists the behavior to protect and is the plan for them.

1. `yarn build`.
2. In a real browser: all three themes; 320px, 390px and 1200px; reduced motion on; no console errors; no sideways scrolling.
3. For motion or navigation: scroll down and back up (nothing stays invisible), then follow links and use back/forward.

To check an animation at a given moment, pause `document.getAnimations()` and set `currentTime`. More techniques are at the end of `docs/implementation-notes.md`.

So far only Chrome has been tested. Say so when Safari, Firefox or a real phone haven't been tried.

## Open follow-ups

Look at the GitHub issues before proposing something new. Among them: flashlight (#19), Storybook (#21), documentation (#22), image placeholders and sizes (#25), Dependabot (#26), clickable work history images (#31), a sliding nav highlight (#32), using the Speed Insights results (#11, #35), accelerometer support (#36), a 404 page animation (#40).

From the production-readiness review: static pages without the theme cookie (#69), Next.js 15.5 (#68), scroll-driven reveal (#71), native details for project info (#72), a popover mobile menu (#70), content-visibility (#65), a pause control for the sky (#67), CI (#73). Decided against a service worker for now (#66).
