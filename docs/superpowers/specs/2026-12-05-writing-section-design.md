# Writing section (rename blog, nav item, redirect)

Short design for a small change on top of PR #16 (`feat/blog`).

## Intent

The site gets a professional writing section for in-depth pieces (personal and
casual posts go to a separate site, rani.ph). The owner chose the label
**Writing**: more formal than "blog", still relaxed. Visitors reach it from the
main menu.

## Approaches

- Hand-written TSX pages like the project pages: full control, but slow to
  write and every paragraph carries markup.
- **MDX files (chosen):** Markdown with the site's styles applied, existing
  components (`Image`, `LoopingVideo`) usable inside posts; listing, sitemap
  and drafts handled automatically. Already built in PR #16.
- A hosted CMS (Notion, Sanity): write from anywhere, but adds a service and
  account; not needed now.

## Decisions

- Owner: route and label are `/writing` and "Writing"; `/blog` redirects there.
- Owner: a menu item for it in the header and footer.
- Our call: menu reads Home · Projects · Writing · Contact Me.
- Our call: the menu item appears only when at least one published (non-draft)
  post exists, so the live site never links to an empty page. In `next dev`,
  where drafts show, it appears whenever a post exists.
- Our call: redirects are permanent: `/blog` → `/writing` and
  `/blog/:slug` → `/writing/:slug` (in `next.config.mjs` `redirects()`).
- Our call: rename everything that says blog to writing (route folder,
  `src/content/blog` → `src/content/writing`, `src/lib/blog.ts` and its test,
  sitemap entries, page titles/descriptions, the example post, AGENTS.md note).
- Rebase `feat/blog` onto main (Node 26 now) and resolve the
  `package.json`/`package-lock.json` conflict by regenerating the lockfile under
  Node 26.

## Left to the builder

- How the menu learns whether published posts exist. `NavBar` is a client
  component rendered by each page and can't read files; e.g. compute it on the
  server (layout/page) and pass it in, or derive it at build time. Keep
  `NAV_LINKS` the single source for header and footer.

## Done means

Tests (including: menu hides Writing with no published posts and shows it with
one; sitemap uses `/writing`), type-check, lint 0 errors, build, and a browser
check at 1280px and 375px of the menu, `/writing`, a post, and both redirects.
