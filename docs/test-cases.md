# Test cases to implement (#24)

The repo has no automated tests yet. These cases describe how the site behaves after the UI refresh, so they can be turned into tests when that work starts.

**Status:** ✓ checked by hand or script in Chrome · ○ not checked yet · ✗ fails today

## Suggested setup

- **Unit:** Vitest or Jest for the data and helpers.
- **End to end:** Playwright against `yarn build && yarn start`, not the dev server. Add WebKit and Firefox projects, plus phone viewports.
- **Widths:** 1440 or 1200 (desktop), 390 and 320 (phone). The mobile menu replaces the nav at 800px and below.
- **Theme:** set the `theme` cookie (`light`, `twilight`, `dark`) before loading.
- **Stable runs:** use `reducedMotion: 'reduce'` except in motion tests. The home page's rotating words and sky and the project artwork never stop, so don't screenshot-compare them.
- **Waiting:** wait for states (attributes, computed styles, URL), not fixed delays. Running many browsers at once made timing samples unreliable.
- **Every test** fails on a page error, a console error or a hydration warning (ignore the expected 404 message on not-found pages, and the two `/_vercel/` scripts outside Vercel).

## A. Data and helpers (unit)

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| A1 | Company `urlPath` and `id` values | All present and unique | ○ |
| A2 | Role `urlPath` within each company | Present and unique | ○ |
| A3 | `findCompany` / `findRole` | Return the match; `undefined` for unknown values | ○ |
| A4 | `isCurrentRole` | True only when `dates` includes "Current" | ○ |
| A5 | `skillsOf` | Languages and tools of all projects, no repeats, first-seen order | ○ |
| A6 | Featured project ids on the home page (`mda`, `mai`, `pendo`) | Each resolves to a project; a missing id would silently drop a card | ○ |
| A7 | Every image path in the data | File exists under `public/` | ✓ (by crawling) |
| A8 | `morphKey` values | Valid CSS identifiers, unique on each rendered page | ✓ (uniqueness) |

## B. Routes and content

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| B1 | Crawl every internal link from the top pages | 18 pages, all 200 | ✓ |
| B2 | `GET /` | 307 to `/home` | ✓ |
| B3 | `/nope`, `/history/nope`, `/history/aol/role/nope` | 404 with the styled page and both buttons | ✓ |
| B4 | Page titles | Home: "Deuvarney \| `<Role>` at `<Company>`". Others end in " \| Deuvarney": "Work History", "`<Company>` - Work History", "`<Role>` at `<Company>`", "Education", "Personal Projects", "Contact" | ✓ |
| B5 | Company page order | "About the company", "My roles", then "Awards" if any | ✓ |
| B6 | Current role | Exactly one "Current role" badge, on MicroStrategy's Principal role | ✓ |
| B7 | Lessard Design dates | "May 2012 - February 2013" | ✓ |
| B8 | Lessard Design banner | Long and square logos (change if #27 removes the long one) | ✓ |
| B9 | Role page "Results" block | Shown only when a project has `outcomes` | ○ |
| B10 | External links | New tab with `rel="noopener noreferrer"` | ✓ |
| B11 | Home name in the rotating words | Dot count is the same on repeated requests (regression, #5) | ✓ |

## C. Header and navigation

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| C1 | Current section | Its nav link has `aria-current="page"`, including on company and role pages | ✓ |
| C2 | Scroll a long page | Header stays at the top (regression: `overflow-x: hidden` broke this) | ✓ |
| C3 | Theme button | Cycles Twilight → Dark → Light → Twilight | ✓ |
| C4 | Reload after choosing a theme | Same theme, rendered by the server with no flash | ✓ (theme kept) / ○ (flash) |
| C5 | First visit, no cookie | Twilight | ✓ |
| C6 | Name on the home page with the OS in light mode | Visible in every theme (regression, #6) | ○ |
| C7 | Click the name in the header | The dot hops along the letters, bounces past the end and returns, also during a page change | ✓ |
| C8 | Click the name under reduced motion | No movement; still goes to the home page | ✓ |
| C9 | Click the name at 320px | The bounces stay clear of the header buttons | ✓ |

## D. Mobile menu (≤800px)

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| D1 | Open | Full-width sheet under the header, five items with icons, current page highlighted | ✓ |
| D2 | Button while open | Shows a close icon, `aria-expanded="true"` | ✓ |
| D3 | Close with the button, Escape, or a tap outside | Menu closes; focus returns to the button | ✓ |
| D4 | Close after scrolling down | Scroll position unchanged (regression: it jumped to the top) | ✓ |
| D5 | Wheel and touch scroll while open | Page does not move | ✓ |
| D6 | Header while open on a scrolled page | Still visible (regression) | ✓ |
| D7 | After closing, and after choosing an item | Page scrolls normally | ✓ |
| D8 | Keyboard only | Arrow keys move between items, Enter follows | ○ |
| D9 | Browser back while open | Menu closes with the page change | ✗ page changes, menu stays open (#28) |
| D10 | Widen past 800px while open | Menu closes or remains usable | ○ |

## E. Home

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| E1 | Heading | Accessible name "Hi there, I am Deuvarney" | ○ |
| E2 | Rotating words | Animate | ✓ |
| E3 | Avatar | Tilts with the pointer | ○ |
| E4 | Each featured card | Opens its role page with the project about 80px from the top, both by click and direct URL. The last project may stop lower if the page runs out of scroll | ✓ |
| E5 | Sky in each theme | Light: sun with beams and flare, clouds gold on the sun's side, birds. Twilight: half-set sun with pulsing glow, lit clouds, V of birds, no background beams. Dark: moon, stars, comets, two owls | ✓ |
| E6 | Change theme | Sun and moon travel to their new places and scenes fade | ✓ |
| E7 | Hidden scenes | Not visible and not animating (regression: the sunset glow showed in every theme); the moon's phases run only in Dark | ✓ |
| E8 | Moon phases | Crescent, half, full and back, lit from the right while growing | ✓ |
| E9 | Sky under reduced motion | A still picture per theme, in place at once, no parallax | ✓ |
| E10 | Scroll the top section | Sky layers lag slightly; the twilight sun stays half visible | ✓ |
| E11 | Sky at 320, 390 and 1200px | No sideways scrolling; hills, sun and trees don't sit on text | ✓ |
| E12 | Sunset clouds as they move | Color follows nearness to the sun; the light inside them doesn't move | ✓ |
| E13 | Load the home page | Sky appears once the browser is idle; the sun or moon comes into place from the right | ✓ |
| E14 | Sunset light | Appears only after the sun arrives, on load and on theme change; leaves at once | ✓ |
| E15 | Switch theme while the sun or moon is coming in | No jump; the sunset light still waits | ✓ |
| E16 | Daytime light | Beams and flare wait for the sun, and are gone in other themes | ✓ |

## F. Work history, education, contact, projects

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| F1 | History at 320 and 390px | Each company name is beside its logo, vertically centered | ✓ |
| F2 | "Experience" breadcrumb | Lands on `/history#<company>` with the company near the top (88px; lower for the last one) | ✓ |
| F3 | Hover a company name | Underline draws, arrow steps forward, logo grows | ✓ |
| F3a | Company names and role cards without hover | Show "View company" or "View role"; the timeline logo opens the company | ✓ |
| F4 | Chips | Default cursor; year chips look different from skill chips | ✓ (cursor) |
| F5 | Education banner at 320px | School logo does not overlap the title | ✓ |
| F6 | Copy email or phone | Clipboard holds the value; label reads "Copied" for 2s, then "Copy" | ✓ |
| F6a | Copy over plain `http` on a network address | Still copies (no `navigator.clipboard` there) | ✓ |
| F7 | Email and phone links | `mailto:` and `tel:`; "Send email" and "Call" are filled, "Copy" outlined | ✓ |
| F8 | Phone number | The stand-in `+1 (123) 456-7890` | ✓ |
| F9 | Projects list | 8 projects: Asteroids (featured) first, then Fake Snake and Blackjack. Fake Snake has "Try it" to its GitHub Pages game | ✓ |
| F10 | "More about this project" | Height animates open and closed; `aria-expanded` follows; open card gets an accent border | ✓ |
| F11 | Scroll with featured details open (desktop) | Artwork sticks 80px from the top | ✓ |
| F12 | Project artwork | SVGs animate | ✓ |

## G. Motion

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| G1 | Load any page | `data-enter` and on-screen `data-reveal` items fade up, ending fully visible | ✓ |
| G2 | Scroll down a long page | Items below slide up into place | ✓ |
| G3 | Scroll back up | Items above slide down into place | ✓ |
| G4 | Scroll every page down and up in steps | Nothing on screen is ever left invisible | ✓ |
| G5 | Park items 20 and 60px inside the screen edges | State settles; no flicker (regression) | ✓ |
| G6 | Navigate client-side, then scroll | New items animate too | ✓ |
| G7 | Dev server (effects run twice) | Entrance not interrupted, nothing stuck | ✓ |
| G8 | Switch theme | Colors fade over 0.6s, including the sky | ✓ |
| G9 | Night mode | Images grayscale; color on hover and on keyboard focus of their card | ✓ |
| G10 | Button hover, press, focus | Lifts 2px; shrinks to 0.95; visible focus outline | ✓ (hover, press) / ○ (outline) |
| G11 | Banner image | Hidden until downloaded, then fades in; no fade when already seen | ✓ |
| G12 | Scroll a banner page | Image moves down up to 120px over 500px of scrolling | ✓ |
| G13 | Reduced motion | No entrance, scroll, parallax, fade or button movement; everything visible | ✓ |
| G14 | JavaScript off | Content and banner photos visible | ✓ (banner) / ○ (content) |

## H. Page transitions

Record `document.startViewTransition` calls, and read the `::view-transition-old/new` animations to see which names paired.

| ID | From → to | Expected to glide | Status |
| --- | --- | --- | --- |
| H1 | History → company | Logo, company title | ✓ |
| H2 | History → role | Logo, role title | ✓ |
| H3 | Company → role | Logo (same position on desktop), role title, banner photo if on screen | ✓ |
| H4 | Role → company breadcrumb | Logo, banner photo | ✓ |
| H5 | Company → history breadcrumb | Logo, company title | ✓ |
| H6 | Home featured card → role | Project image | ✓ |
| H7 | Lessard Design, both directions | Square logo, like the others | ✓ |
| H8 | Any other nav link | Cross-fade; header stays put | ✓ |

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| H9 | Back and forward through several pages | Same pairs reversed; scroll position restored | ✓ |
| H10 | Several quick back or forward presses | Ends on the right page with its content | ✓ |
| H11 | Reload, then back | Scroll kept on reload; back still works | ✓ |
| H12 | Modified click, current page, external link, hash-only | Not intercepted | ✓ (modified, current) / ○ (external, hash) |
| H13 | Server takes over 1.5s | Screen is not frozen; page arrives fully visible | ✓ |
| H14 | Second click while the next page is loading | Currently ignored. Decide whether that is acceptable | ✓ (behaves as described) |
| H15 | Reduced motion, or no View Transitions API | Navigates and restores scroll with no animation | ✓ |
| H16 | After every transition | No `view-transition-name` left on elements (except the header); nothing hidden | ✓ |
| H17 | Safari swipe back | No double animation | ○ |

## I. Layout and browsers

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| I1 | Every page at 1440, 390 and 320px | No sideways scrolling | ✓ |
| I2 | Long role titles on a 320px phone | Banner grows; logo and title not clipped | ✓ |
| I3 | All three themes, every page | Text readable | ○ (spot checked only) |
| I4 | Safari, Firefox, a real iPhone and Android phone | Sections C to H behave | ○ |

## J. Contact page versions

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| J1 | `/contact` with no `contact-version` cookie | Classic page with "Try it" | ✓ |
| J2 | "Try it", then reload, nav links and back | New page each time, with "Switch back to classic" | ✓ |
| J3 | "Switch back to classic", then back | Classic page; cookie removed | ✓ |
| J4 | `/contactBeta` | New page, no switch, not indexed | ✓ (page, switch) |
| J5 | New page at 1200, 390 and 320px | No sideways scrolling; on phones the panels fill the screen | ✓ |
| J6 | Tab through the panels; rest the mouse on a closed one | It opens | ✓ |
| J7 | Reduced motion | Artwork and pictures hold still; no flights or rings; "Copied!" still shows | ✓ |
| J8 | "Send email" | The envelope takes off | ✓ |
| J9 | Leave a panel open | Bubble lines and LinkedIn's people change each round | ✓ |
| J10 | Switch to another panel and back to Email, then watch a full loop (screenshots, not computed styles) | The envelope slides out past the right edge and in from the left; it never fades in view | ✓ |

Section F's email and phone cases apply to both versions.

## K. Analytics

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| K1 | Load a page, follow links, go back (local production build) | One page view queued per navigation, with the route pattern | ✓ |
| K2 | Production, after turning both on in the Vercel dashboard | Page views and speed measurements appear there | ○ |

## L. Nudges

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| L1 | First visit to `/home` | No nudge | ✓ |
| L2 | Visits 2 to 5, waiting each time | Peek, swing, slump, shake, then nothing on visit 6 | ✓ |
| L3 | Use the theme button, during a nudge or before any | Never appears again; during one, it answers about the new sky | ✓ |
| L4 | Close button or Escape | It sulks off and never appears again | ✓ (Escape) / ○ (button) |
| L5 | Ignore it | Leaves after 12s; the next visit gets the next one | ✓ (leaves) |
| L6 | Point a mouse at the swinging button | Dodges once, then holds still. No dodge on touch | ✓ (mouse) / ○ (touch) |
| L7 | Reduced motion | Eyes and bubble only | ✓ |
| L8 | 320, 390 and 1200px, all themes | Bubble stays on screen, no sideways scrolling | ✓ |
| L9 | A tab opened in the background | No appearance is used up | ○ |
| L10 | Screen reader | The line is announced; the button keeps its name | ○ |
| L11 | Classic `/contact`, visits 1 to 6 and on, waiting 8s each | An act on every visit: all four first, in random order, then more, never the same twice running; otherwise as L3, L4, L6 and L7 | ✓ |
| L12 | "Try it" during a nudge, then "Switch back to classic" | The new page opens; no nudge after switching back | ✓ |
| L13 | "Try it" at 320, 390 and 1200px | Full width on phones as before; button and bubble stay on screen | ✓ |
| L14 | Hold the theme button or "Try it" for 3s, then let go | A ring closes in, it says they've never met and its memory is cleared; the theme doesn't change and the new page doesn't open | ✓ (mouse, emulated touch) / ○ (real phone) |
| L15 | A short press or click | Works as before | ✓ |

## M. Character and holiday scenes

Automate with the clock and `Math.random` controlled, or force a scene on `/sceneBeta`.

| # | Do | Expect | Checked |
| --- | --- | --- | --- |
| M1 | `/home` wider than 800px | The character walks in, speaks and leaves, behind the trees | ✓ |
| M2 | `/home` at 800px or narrower | No scene, and no scene code downloaded | ✓ (no scene) / ○ (download) |
| M3 | A visit when the theme button nudge shows | The character waits for the nudge to finish | ✓ |
| M4 | A short window, top section partly below it | It waits until its spot is scrolled into view | ✓ |
| M5 | `yarn check:scenes` | No impossible mix in thousands of draws | ✓ |
| M6 | Santa on a plain visit, Twilight or Night; then switch theme | He crosses silently, the character reacts in order and watches; gone by day | ✓ |
| M7 | Tropical scene | Greeting, then lyrics and lights without sound; "Hear the tune" plays it, also before the character arrives | ✓ (sound rendered, not heard) |
| M8 | Reduced motion | No Santa; snow, sea and walking don't move | ✓ |
| M9 | Every scene, all three themes, 801 and 1200px | Nothing covers the text or a snowman; no sideways scrolling; no console errors | ✓ (spot checks, also 1920px) / ○ (every combination) |
| M10 | Leave `/home` mid-song | The sound stops | ○ |
| M11 | Safari, Firefox | As above | ○ |
| M12 | `/home`, with the browser kept busy | No scene until it has loaded and is idle | ✓ (idle callbacks held back by the test) |
| M13 | A beach or North Pole scene, then a plain visit | Hills, trees, birds and village come back | ✓ |
| M14 | A holiday visit; December 24; after the 25th; January | The first line is the greeting for the date | ✓ |
| M15 | Snow | It falls and lies on the ground; no birds | ✓ |
| M18 | A clear holiday visit to the hills | No snowman, cabin, signpost, canes or Flurry, and no lines about them; Santa may pass | ✓ |
| M19 | Northern lights asked for between December 1 and January 6 | Another scene is drawn; the preview button is greyed out | ✓ |
| M20 | Load `/home` at night to a beach, North Pole or snowy visit | Trees, owls or birds that don't belong never appear, even for a moment | ✓ |
| M21 | Load `/home` wider than 800px; then with the scene never arriving | The sun or moon comes in once the scene is drawn; without one, after about 4s. Phones don't wait | ✓ |
| M16 | Flurry | Leans, turns, waves, taps his head and talks; never over the character; no ordinary snowman beside him | ✓ |
| M17 | The goodbye wave | Elbow out to the side, forearm up, hand clear of the bubble | ✓ |
| M22 | Carols by the tree, each theme | Tree, presents, carollers; snow falling and lying; no owls or birds | ✓ |
| M23 | "Listen", twice | A different carol each time, about 15s, then it stops; the button shows the words of the line being sung | ✓ (words) / ○ (sound, by ear) |
| M24 | Press again mid-song; change scene; leave the page | The singing stops | ✓ |
| M25 | Stay on the tree scene | The character leaves and returns, greeting only once; Santa passes more than once at Twilight and Night | ✓ |
| M26 | Light theme, December 1 to January 6, any scene; then another date | No lens flare over the holidays; it is back outside them | ✓ |
| M27 | December 31 and January 1, Twilight or Night, the fireworks scene | Bursts over the hills, party suit and hat, no birds, owls stay; the first line is the greeting | ✓ |
| M28 | December 31 in the browser's clock, the fireworks scene | A countdown to local midnight at the bottom of the hero; the last ten seconds are big numbers; then "Happy New Year!" for 5s and a 15s finale; then calm, and the label is gone | ✓ |
| M29 | January 1, or any date but the 31st | Fireworks without a countdown | ✓ |
| M30 | Reduced motion | One still picture of bursts, nothing moves; the countdown text still updates | ✓ |
| M31 | Light theme on December 31; switch to Light during the fireworks | The scene can't be played by day; switching to Light takes the fireworks away | ✓ (rules) / ○ (live switch) |
| M32 | Scroll the sky off screen; hide the tab | No drawing until it is back | ○ |
| M33 | A New Year's scene, December 28 to January 7 | No Santa or elf costume; a party hat; no party clothes outside the week | ✓ (`yarn check:scenes`) |
| M34 | The countdown | Not a button: no hover, no pointer cursor, not focusable; read out as a timer with one fixed label | ✓ (markup) / ○ (screen reader) |
| M35 | December 28 to January 1, Twilight or Night, any scene, many visits | All four New Year's scenes turn up (fireworks, ball drop, banner, resolutions), always in the party suit; 2027 glasses on about two visits in five, on any scene | ✓ (`yarn check:scenes`) |
| M36 | The ball drop on December 31, browser clock at 23:59:00 | Ball at the top of the pole, then sliding down over the last minute with the countdown; lands at midnight, numerals light, confetti for 15s, the character says "Happy New Year!" | ✓ |
| M37 | The ball drop on January 1 | Ball on the roof, numerals lit, no countdown | ✓ |
| M37a | The ball drop on December 28 to 30 | Ball waits at the top of the pole, no countdown, numerals dark; the button still drops it | ✓ |
| M38 | Press "Bring in the New Year" on any day | The tune plays, the ball drops and lands on its last note (about 30s), the button shows the words; at the end the ball goes back to where it really is. Pressing again mid-song stops it and puts the ball back | ✓ / ○ (heard on a real device) |
| M39 | Open the ball drop and don't press anything | No sound | ✓ |
| M40 | The banner, any theme | Reads "HAPPY NEW YEAR" and the right year; clear of the heading at 1000px, 1280px and 1920px; no confetti or sway with reduced motion | ✓ |
| M41 | Resolutions on December 31, then January 1 | Four lines said in order, "Resolution one" to "four" on the 31st, status reports on the 1st; the board writes each as it is said, then a commit (31st) or a stash (1st) | ✓ |
| M42 | The fireworks for a minute or two at Night | At least one burst spells the year in gold, legible, above the heading; reduced motion has it in the still picture | ✓ |
| M43 | The character with the year glasses, December 31 and January 1 | The digits are the year (2027 from December 31, 2026 to January 1, 2027) | ✓ |
| M45 | The ball landing (real midnight or the button), Twilight or Night | Fireworks burst close about the ball for the 15 second finale, then stop; none in Light or with reduced motion | ✓ |
| M46 | December 28 to 30, a scene with the scoreboard | It says "4 days", "3 days" or "2 days" to the New Year, never a clock; the fireworks and ball drop always have it, the banner and resolutions about half the time | ✓ |
| M49 | `/sceneBeta`, January 4 and January 7, Occasion "New Year's" | The scenes are on (banner, resolutions, ball drop at night; the ball rests on the roof, no countdown); the greeting is "Happy New Year!"; the resolutions say "Day 4" / "Day 7" | ✓ |
| M50 | Draw many visits, December 31 at dusk, then January 7, then June | New Year's scenes about 85% of visits on the 31st, 15% on January 7, none in June; the numbers match `OCCASION_CHANCE` | ✓ (`yarn check:scenes`) |
| M51 | The carols or the North Pole on December 29 or January 4 | Christmas clothes only, never party clothes, glasses or a scoreboard; the ball drop and the fireworks never have Santa, his flight or his clothes | ✓ (`yarn check:scenes`) |
| M52 | The ball drop, wait a few seconds without touching the button | It hops now and then and a ring spreads from it; hovering or focusing it stops that; after one press it never does again in that visit; with reduced motion it never does | ✓ |
| M53 | The ball drop on December 31, in view at 30.5 seconds before midnight, a browser that lets the page make sound | The tune starts by itself, the button shows the words, the ball keeps its real drop, and the last note and the landing come with midnight | ✓ (Chrome; not heard) |
| M54 | The same, but the visitor pressed the button earlier, the tab is hidden, the page joined later, or the browser blocks sound | No tune starts by itself (and none starts late); the button works | ✓ (blocked case simulated) |
| M55 | Press the button on December 31, wait for the demo to end | The countdown carries on from the real time, not from when the page loaded | ✓ |
| M47 | `/sceneBeta`, Occasion dropdown | Only that occasion's scenes are listed; picking one moves the date to a day it happens on | ✓ |
| M48 | The year glasses in Light | Red and outlined in white, readable at the avatar's size | ✓ |
| M44 | Scenes with a countdown or a ball, and the carol "Auld Lang Syne" | The melody is F G A C D, without an E | ✓ (notes written out) / ○ (heard) |

## N. Production readiness

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| N1 | `GET /robots.txt` | Allows everything and names the sitemap | ✓ |
| N2 | `GET /sitemap.xml` | The five pages, every company and every role; not `/`, `/contactBeta` or the `*Beta` pages | ✓ |
| N3 | Every indexable page | One canonical link to its own address; `/home` for the homepage | ✓ |
| N4 | `/contactBeta` and the `*Beta` prototypes | `noindex`, and not disallowed in robots | ✓ |
| N5 | Any page | `og:image` and `twitter:image` resolve to a 1200 x 630 PNG | ✓ |
| N6 | `/home` | One `Person` JSON-LD block, parsable, with the current role | ✓ |
| N7 | `/manifest.webmanifest` | Name, `/home` start, and both icons load | ✓ (served) / ○ (install on a phone) |
| N8 | `theme-color` and `color-scheme` per theme cookie | Match the theme's page color | ○ |
| N9 | Add a company or role to the data | It appears in the sitemap with no other change | ○ |
| N10 | `/home` heading as read by a screen reader | "Hi there, I am Deuvarney, `<Role>`", not the rotating words | ○ |

| N11 | Any page's response headers | The five security headers; no `X-Powered-By` | ✓ |
| N12 | Load every page type in Chrome | No console message about a content policy, other than the two `/_vercel/` scripts outside Vercel | ✓ |
| N13 | `/contactBeta` | The artwork loads inside each panel's `<object>` | ✓ |
| N14 | A file in `public/` asked for without `?v=` | `Cache-Control` of a day plus stale-while-revalidate; `_next/static` stays immutable | ✓ (local) / ○ (on Vercel) |
| N15 | Another site embedding this one in a frame | Refused | ○ |

| N16 | Tab once on any page, then Enter | The first stop is "Skip to content", visible; Enter lands on the one `<main id="main">` | ✓ |
| N17 | Light theme, then the others | `html` `color-scheme` is `light`, then `dark`; scroll bars match | ✓ (computed) / ○ (by eye on Windows) |
| N18 | Tab through the header | A clear accent ring on each link and button | ✓ |
| N19 | `prefers-contrast: more`, and forced colors | Borders clearly visible; nothing disappears | ✓ (emulated) |
| N20 | Theme button | Its name includes the current theme | ✓ |
| N21 | Links that open a new tab | Their name ends "(opens in a new tab)" for screen readers, with no visual change | ✓ |
| N22 | A page that throws | The styled "That one's on me" page with "Try again", status 500 | ✓ |

| N23 | The Gathr and MDA project tiles (home page, role pages) | Show the same pictures as before, in WebP | ✓ |

| N24 | A company, role or education banner | Looks as before in every theme; the server page has a preload link for its picture | ✓ |
| N25 | Scroll a banner | The picture lags behind the page (parallax); reduced motion keeps it still | ✓ (scroll) / ○ (reduced motion) |
| N26 | Night theme banner | Grayscale until hovered, then in color | ✓ |
| N27 | Open a banner page, go back and forward | The picture is shown each time, never stuck invisible | ✓ |
| N28 | A narrow phone screen | The banner picture downloaded is a small size (about 50 KB for education) | ✓ |

| N29 | Page source after one build | Every picture address carries the same `?v=<key>`; the key in the server HTML equals the one in the browser code | ✓ |
| N30 | Two builds | Different keys | ✓ |
| N31 | A picture asked for with `?v=` | `public, max-age=31536000, immutable`; one `Cache-Control` header only, also for `/icon.png`, `/apple-icon.png` and `/favicon.ico` | ✓ (local) / ○ (on Vercel) |
| N32 | Replace a file in `public/`, build and reload | The new picture shows with no hard refresh | ○ |

## O. Upcoming page

| ID | Case | Expected | Status |
| --- | --- | --- | --- |
| O1 | `GET /upcoming` | 200, one `h1`, one `main`, `noindex` | ✓ |
| O2 | Every issue number on the page | It is an open issue (or the pull request in review); no duplicates | ✓ (by script, once) |
| O3 | Every open "Follow-up" issue with work left | It is on the page, naming only what is left | ✓ (once; keep in step) |
| O7 | An item with details | The points show under the title as a tree, lined up with the title, ending in a corner; the link's name is just the title | ✓ |
| O4 | Links | New tab, `rel="noopener noreferrer"`, to the right issue | ✓ |
| O5 | Three themes, 390px and 1200px | Readable, no sideways scroll | ✓ |
| O6 | The page is not in the navigation or any sitemap | True | ✓ |

## Where to start

1. B1 to B3, I1 and the console-error check: cheap, and they cover every page.
2. D3 to D6, G4, G5, H9 and M28: these guard bugs that actually happened.
3. I4 in CI for WebKit and Firefox: the biggest untested area.
