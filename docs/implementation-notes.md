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

## How changes were checked

There are no automated tests yet (#24), so these were throwaway scripts driving headless Chrome through its DevTools protocol.

- **Build without disturbing the dev server:** copy `src`, `public`, the config files and `node_modules` elsewhere, leave out unfinished folders under `src/app`, and run `node_modules/.bin/next build` there.
- **A moment in an animation:** pause `document.getAnimations()` and set `currentTime`, then take a screenshot.
- **Things on a timer or a loop:** raise `playbackRate` and read the text a few times.
- **Phone-over-network behavior:** open the dev server by the computer's network address, not `localhost`.
- **Copy:** use real mouse events. Headless Chrome refuses the older copy command for scripted clicks. Capture the `copy` event and cancel it, so the real clipboard isn't touched.
- **Cached route types:** after deleting a route, `tsc` can fail on `.next/types`. Delete that route's folder there.
