# Deuvarney's portfolio

A personal portfolio of work history, education and projects. It is meant to look **creative**, not corporate.

Next.js 14 (app router), React 18, TypeScript, SCSS modules, MUI 5 (icons, menu, collapse), Tailwind 4 (only in a few effect components), `motion`. Deployed on Vercel. Node 24.

**Before any UI, styling or animation work, read the `portfolio-design` skill** (`.claude/skills/portfolio-design/SKILL.md`).

## Commands

```bash
yarn dev      # local preview
yarn build    # type check, lint and production build; run before calling work done
```

`yarn build` and `yarn dev` share `.next`. If a dev server is running, build a copy of the project instead.

`yarn.lock` is the lockfile in use. `package-lock.json` is out of date (#12).

## Working with the owner

- Commit or push only when asked. Work on a branch and open pull requests against `dev_v1`, the default branch.
- Say so before removing or replacing anything visual. Effects and logos that looked optional have turned out to matter.
- Ideas for "later" become GitHub issues titled `Follow-up: ...`.
- When asked what you think, give a recommendation and wait before building.
- The repository is public. Keep personal details out of code comments, docs and issues.
- Untracked files under `src/app/` (such as `todo/` or `site.webmanifest`) are the owner's work in progress: leave them out of commits. An empty `page.tsx` among them makes a local `yarn build` fail.

## Where things are

| What | Where |
| --- | --- |
| Work history and education content | `src/utils/workHistory.ts` |
| Personal projects content | `src/utils/personalProjects.ts` |
| Email address and phone number | `src/utils/contactInfo.ts` |
| Contact page: classic version and the opt-in | `src/app/contact` |
| Contact page: new version (also at `/contactBeta`) | `src/app/contactBeta` |
| Speech bubble text in the new contact page | `src/app/contactBeta/chatter.ts` |
| Theme colors and site-wide motion | `src/app/globals.css` |
| Shared page, card, chip and button styles | `src/styles/ui.module.scss` |
| Header, navigation, mobile menu | `src/components/Appbar` |
| Page transitions / scroll reveal | `src/components/PageTransitions`, `src/components/ScrollReveal` |

Some components in `src/components` are no longer used. Don't build on them, and don't delete them unasked (#12).
