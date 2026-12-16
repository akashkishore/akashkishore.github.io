# akashkishore.com

The source code for my personal website, [www.akashkishore.com](https://www.akashkishore.com): a homepage, an info/CV page, and a writing section.

It's a [React](https://react.dev) site built with [Vite](https://vite.dev), styled with [Tailwind CSS](https://v3.tailwindcss.com), and hosted on GitHub Pages. Writing posts are [MDX](https://mdxjs.com) files, which are Markdown files that can also contain components.

## Running it on your computer

You need [Node.js](https://nodejs.org). The automatic checks on GitHub use version 24.

```sh
npm install        # once, and again whenever package.json changes
npm run dev        # starts the site at http://localhost:5173 and reloads as you edit
```

Other commands:

| Command | What it does |
|---|---|
| `npm test` | Runs the tests once. |
| `npx tsc` | Checks the TypeScript types. |
| `npm run build` | Builds the finished site into `dist/`. |
| `npm run preview` | Serves the built `dist/` at http://localhost:4173, exactly as it will look online. Run `npm run build` first. |

## How changes go live

1. Make the change on a new branch and open a pull request on GitHub.
2. GitHub runs the type check, the tests and a build on the pull request, and shows a green tick or a red cross. A pull request can only be merged once the checks pass.
3. Merging the pull request into `main` publishes the site automatically. It takes about a minute, and you can watch it on the repo's **Actions** tab.

Direct pushes to `main` are blocked, so every change goes through a pull request. To undo a merged change, use the **Revert** button on its pull request, then merge the pull request that creates.

The setup lives in `.github/workflows/check-and-deploy.yml`. The custom domain is set under **Settings → Pages**, not in a file.

## Adding a writing post

1. Create `src/content/writing/posts/<slug>.mdx`. The slug is the post's address: `my-new-post.mdx` appears at `www.akashkishore.com/#/writing/my-new-post`.
2. Start the file with the post's details, between `---` lines:

   ```yaml
   ---
   slug: my-new-post            # must match the file name
   title: My new post
   date: 2026-12-10             # year-month-day
   excerpt: One sentence shown in the post list.
   category: Science            # Papers, Cooking, Science or Misc (listed in src/content/writing/categories.ts)
   tags:                        # optional
     - some-topic
   featured: false              # optional; true pins it to the top of the Writing page
   heroImage: /images/writing/my-photo.jpeg   # optional
   heroAlt: What the photo shows               # optional; also shown as the caption
   ---
   ```

   A `Papers` post can also list the paper it covers, with `paperTitle`, `paperVenue`, `paperYear` (in quotes, like `"2017"`) and `paperUrl`.

3. Write the post in Markdown below that.
   - `##` and `###` headings appear in the table of contents.
   - Code blocks with a language (```` ```python ````) get syntax highlighting and line numbers.
   - For an equation, use `<Equation latex="E = mc^2" />`. Add `display` to put it on its own line.
4. Put images in `public/images/writing/` and refer to them as `/images/writing/<file>`. Resize photos to about 1600 px wide first; phone photos are much bigger than the site needs.
5. Check it with `npm run dev` before opening a pull request. If a required detail is missing, the slug doesn't match the file name, or the category isn't one of those in `src/content/writing/categories.ts`, the site won't load. The browser console (right-click → Inspect → Console) then names the post and the problem. The automatic checks on GitHub don't catch this yet, because the tests use sample posts.

Word counts and search are worked out from the post automatically.

## Where things are

| Path | What's there |
|---|---|
| `src/App.tsx` | The list of pages and their addresses. |
| `src/pages/` | One file per page: `HomePage`, `InfoPage`, `WritingIndexPage` (the post list), `WritingArticlePage` (a single post) and `NotFoundPage` (unknown addresses and missing posts). A page's own sidebars are in its file. |
| `src/components/layout/` | The frame around every page: the top bar, the three-column layout, and the default left and right sidebars. On phones the columns stack: each page says whether its sidebars go above or below the main column, or are left out (`ThreeColFrame.tsx`). |
| `src/components/writing/` | Pieces of the writing section: post cards, search, filters, the table of contents and the post details. |
| `src/components/` | Smaller pieces, like the social links and the homepage greeting. |
| `src/hooks/` | Shared page logic, like the writing filters and setting the browser-tab title. |
| `src/lib/` | Small helpers for dates and scrolling. |
| `src/content/` | The site's text: `site.ts` (name, links, social icons), `home.tsx` (homepage text and greetings), `info.tsx` (the CV), `contact.ts` (the email address). |
| `src/content/writing/` | The writing posts, the list of categories (`categories.ts`), and the code that loads them. |
| `src/index.css` | Site-wide styles and fonts, and the light and dark values of the site's named colours. |
| `tailwind.config.js` | The named colours: `text-primary` (main text), `text-muted` (secondary text), `text-subtle` (dates, counts, labels) and `border-line` (borders and dividers). Use these instead of greys like `text-neutral-500`, so dark mode and contrast stay right. |
| `index.html` | The page every address loads: the browser-tab title, the description and link-preview tags, and a small script that picks light or dark before the page is drawn. |
| `src/assets/` | Fonts, icons and the portrait. `src/assets/fonts/README.md` explains how the fonts were made. |
| `public/` | Files served as they are: the browser-tab icons, `manifest.json`, the link-preview image (`og-image.jpg`) and the post images. |
| `src/test/` | Sample posts used by the tests, so the tests don't depend on real posts. |
