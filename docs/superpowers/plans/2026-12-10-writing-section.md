# Writing Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename the blog to "Writing" at `/writing`, redirect `/blog`, and add a Writing menu item that shows only when a published post exists.

**Architecture:** Rename routes/content/lib from blog to writing; permanent redirects in `next.config.mjs`. A pure `navLinks({ hasWriting })` builds the menu; a server-side `getNavLinks()` decides `hasWriting` from `getPosts()`. `NavBar` becomes a small async server component that passes links to the existing client UI (renamed `NavBarMenu`); `Footer` (already server) awaits `getNavLinks()`.

**Tech Stack:** Next.js 16 App Router, `@next/mdx`, Vitest, Node 26.

**Spec:** `docs/superpowers/specs/2026-12-05-writing-section-design.md`

## Global Constraints

- Label "Writing", path `/writing`; menu order Home · Projects · Writing · Contact Me.
- `/blog` → `/writing` and `/blog/:slug` → `/writing/:slug`, `permanent: true`.
- Writing shows in the menu only when `getPosts()` returns at least one post (drafts count only outside production, as `getPosts` already does).
- No "I" in meta descriptions. Format only touched files.

## Review Focus

- Production build with only the draft post: no Writing link in header or footer, `/writing` not in sitemap (sitemap test covers; header/footer checked in browser).
- Client bundle must not import `node:fs` (NavBarMenu must not import `@lib/writing`); `npm run build` proves it.
- Active state: on `/writing/<slug>` the Writing item is highlighted (existing `startsWith` logic; browser check).
- Storybook still builds: stories render `NavBarMenu` with explicit links (`npm run build-storybook`).
- Old `/blog/<slug>` links land on the post (browser check of redirect).

---

### Task 1: Rename blog to writing, with redirects

**Files:**
- Move: `src/app/blog` → `src/app/writing` (page component names `WritingPage`, `WritingPostPage`; `PageProps<"/writing/[slug]">`), `src/content/blog` → `src/content/writing`, `src/lib/blog.ts(+.test.ts)` → `src/lib/writing.ts(+.test.ts)`
- Modify: `src/app/sitemap.ts(+.test.ts)`, `next.config.mjs`, `src/mdx-components.tsx` comment, example post text, `AGENTS.md`
- Create: `next.config.test.ts`

- [ ] **Step 1: Tests first.** `next.config.test.ts`: `(await config.redirects())` contains `{ source: "/blog", destination: "/writing", permanent: true }` and `{ source: "/blog/:slug", destination: "/writing/:slug", permanent: true }`. Update `sitemap.test.ts` to expect `/writing` and `/writing/<slug>` and no `/blog` URL.
- [ ] **Step 2: Run** `npx vitest run next.config.test.ts src/app/sitemap.test.ts` → FAIL.
- [ ] **Step 3: Implement** with `git mv`; update imports `@lib/blog` → `@lib/writing`, every `/blog` href, error message path, title `Writing | Jadurani Davalos`, heading "Writing", description "Articles on software engineering and the projects behind this portfolio, by Jadurani Davalos."
- [ ] **Step 4: Run** `npm test`, `npx tsc --noEmit` → PASS; `grep -rn "blog" src next.config.mjs` shows only the redirect sources and the image-path example (renamed to `images/writing/`).
- [ ] **Step 5: Commit** `feat: rename blog to writing and redirect /blog`.

### Task 2: Writing menu item

**Files:**
- Modify: `src/lib/nav-links.ts`, `src/components/NavBar/NavBar.tsx`, `NavBar.stories.tsx`, `src/components/Footer/Footer.tsx`, `Footer.stories.tsx` if it renders `Footer`
- Create: `src/components/NavBar/NavBarMenu.tsx`, `src/lib/nav-links.test.ts`

**Interfaces:**
- `navLinks({ hasWriting }: { hasWriting: boolean }): NavLink[]` in `src/lib/nav-links.ts` (pure, client-safe; `NAV_LINKS` removed).
- `getNavLinks(): Promise<NavLink[]>` in `src/lib/writing.ts` (server).
- `NavBarMenu({ links, activeRoute? })` client; `NavBar({ activeRoute? })` async server, unchanged call sites.

- [ ] **Step 1: Test** `nav-links.test.ts`: labels for `hasWriting: false` equal `["Home", "Projects", "Contact Me"]`; for `true` equal `["Home", "Projects", "Writing", "Contact Me"]`, Writing path `/writing`.
- [ ] **Step 2: Run** → FAIL (no `navLinks`).
- [ ] **Step 3: Implement** the interfaces above; Footer becomes `async` and uses `getNavLinks()`; stories pass `navLinks({ hasWriting: true })`.
- [ ] **Step 4: Verify** `npm test`, `npx tsc --noEmit`, `npm run lint` (0 errors), `npm run build`, `npm run build-storybook` (delete output). Browser at 1280/375 on `next start`: production build has no Writing item; with the example post flipped to `draft: false` locally (not committed), the item shows in header, mobile menu and footer, is active on a post, and `/blog` and `/blog/how-to-write-a-post` redirect.
- [ ] **Step 5: Commit** `feat: add writing to the menu once a post is published`.

## Rulings during execution

- Task 2: `src/app/page.tsx` and `src/app/projects/page.tsx` are client components, so an async server `NavBar` (and `node:fs`) can't be imported there; the build failed. `NavBar` stays one client component taking `links`, rendered once in `src/app/layout.tsx` beside `Footer`; the per-page `<NavBar>` lines are removed. Same DOM order (it was always first). Side effect: the 404 page now has the menu too.
- Final review: fixed the phone menu staying open after back/forward (NavBar now stays mounted in the layout) — `NavBar.test.tsx` RED→GREEN. Fixed `/writing` showing an empty page that `/blog` redirects to: it is now a 404 until a post is published — `writing/page.test.tsx` RED→GREEN. Suite 84/84.
- Deferred minor: post link previews (Open Graph) still use the site-wide title, like the project pages.
