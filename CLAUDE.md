# Deuvarney's portfolio

A personal portfolio of work history, education and projects. It is meant to look **creative**, not corporate.

Next.js 14 (app router), React 18, TypeScript, SCSS modules, MUI 5 (icons, menu, collapse), Tailwind 4 (only in a few effect components), `motion`. Deployed on Vercel, with its Web Analytics and Speed Insights. Node 24.

**Before any UI, styling or animation work, read the `portfolio-design` skill** (`.claude/skills/portfolio-design/SKILL.md`).

## Commands

```bash
yarn dev      # local preview
yarn build    # type check, lint and production build; run before calling work done
yarn check:scenes  # after changing what the homepage scenes may show
```

`yarn build` and `yarn dev` share `.next`. If a dev server is running, build a copy of the project instead.

`yarn.lock` is the lockfile in use. `package-lock.json` is out of date (#12).

## Working with the owner

- Commit or push only when asked. Work on a branch and open pull requests against `dev_v1`, the default branch.
- Say so before removing or replacing anything visual. Effects and logos that looked optional have turned out to matter.
- Ideas for "later" become GitHub issues titled `Follow-up: ...`. Give each the `upcoming` label, a `group: <id>` label and an `## Upcoming` section (see the skill), and the upcoming page shows it with no code change. Closing the issue removes it.
- Update the docs with each change, before moving on to the next: rules in the skill, how it was built in `docs/implementation-notes.md`, behavior to protect in `docs/test-cases.md`.
- When asked what you think, give a recommendation and wait before building.
- The repository is public. Keep personal details out of code comments, docs and issues.
- Untracked files under `src/app/` (such as `site.webmanifest`) are the owner's work in progress: leave them out of commits. An empty `page.tsx` among them makes a local `yarn build` fail.

## How a change goes from idea to `dev_v1`

1. Bigger or visual ideas: recommend, then prototype where it can't affect the live page.
2. Check it in a browser (see the skill), and say what wasn't tried.
3. When asked to commit: branch from the latest `origin/dev_v1`, one commit per concern, then a pull request.
4. When asked to merge: wait for the Vercel check, then merge with a merge commit. Merging triggers a deployment.
5. Tick or close issues only once the change is merged. When steps remain outside the code (a dashboard setting, a check in production), write `Part of #N` in the pull request, not `Closes #N`, and leave those boxes unticked.

`docs/implementation-notes.md` records how past changes were built and checked.

## Where things are

| What | Where |
| --- | --- |
| Work history and education content | `src/utils/workHistory.ts` |
| Personal projects content | `src/utils/personalProjects.ts` |
| Email address and phone number | `src/utils/contactInfo.ts` |
| Contact page: classic version and the opt-in | `src/app/contact` |
| Contact page: new version (also at `/contactBeta`) | `src/app/contactBeta` |
| Speech bubble text in the new contact page | `src/app/contactBeta/chatter.ts` |
| Page titles, descriptions, link preview, sitemap, robots, manifest | `src/app/layout.tsx`, `src/utils/site.ts`, `src/app/socialImage.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts` |
| Security headers, picture caching and the build key, image settings | `next.config.js`, `src/utils/asset.ts` |
| Theme colors and site-wide motion | `src/app/globals.css` |
| Shared page, card, chip and button styles | `src/styles/ui.module.scss` |
| Header, navigation, mobile menu | `src/components/Appbar` |
| Visitor analytics and speed measurements (Vercel) | `src/app/layout.tsx` |
| Animation on the name in the header | `src/components/Appbar/Wordmark.tsx` |
| Attention-getting gags (theme button, "Try it") | `src/components/Nudge`, lines in `themeNudge.ts` (`Appbar`) and `inviteNudge.ts` (`app/contact`) |
| Homepage sky (sun, moon, clouds, birds, owls) | `src/app/home/sky` |
| The character, holiday scenes and their art (previewed at `/sceneBeta`) | `src/app/home/sky/Character.tsx`, `src/app/home/scenes` |
| What may appear in a scene, and what goes with what | `src/app/home/scenes/rules.ts` |
| 404 page (animation planned, #40) | `src/app/not-found.tsx` |
| What is planned (the `/upcoming` page, unlinked) | The open issues labeled `upcoming`, read by `src/app/upcoming/fromIssues.ts`; `items.ts` holds the groups and the fallback |
| How past changes were built / behavior to test | `docs/implementation-notes.md`, `docs/test-cases.md` |
| Page transitions / scroll reveal | `src/components/PageTransitions`, `src/components/ScrollReveal` |

Some components in `src/components` are no longer used. Don't build on them, and don't delete them unasked (#12).
