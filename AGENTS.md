<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## About this site

Ryan's personal website. Next.js (App Router) + Tailwind + shadcn/ui. The look is quiet and text-first: one narrow column, neutral colors, Geist font. Keep it that way, and keep it personal rather than résumé-like. Ryan doesn't want it to read like LinkedIn: no metrics, no achievement bullets, no job history sections.

- `src/lib/site.ts`: name, description, links, and the photo list.
- `src/content/posts/`: posts ("Thoughts"), one `.mdx` file each.
- `public/photos/`: images.

## Writing a new post ("Thoughts")

When Ryan asks for a new post:

1. Create `src/content/posts/<slug>.mdx`. Make the slug short, lowercase and hyphenated, from the title. The slug becomes the URL: `/thoughts/<slug>`.
2. Frontmatter:
   ```md
   ---
   title: "Post title"
   date: "YYYY-MM-DD"
   timestamp: "YYYY-MM-DDTHH:mm:ss±HH:MM"
   summary: "One sentence, shown in link previews."
   draft: false
   ---
   ```
   - `date` is **today's date** (the day the post is written). Get it from the system (`date +%F`); don't guess it. Never change the date of an existing post unless asked.
   - Include the actual local write/publish time in `timestamp`, including the timezone offset. Capture it when the post is pushed, rather than estimating it later. The site displays this timestamp near the title. Older posts without a timestamp should be left alone.
   - Posts submitted by Ryan should go live by default, so use `draft: false` (or omit the line if the site treats omission as published).
3. Voice: first person, casual and plain, like Ryan talking. Short paragraphs. The source notes do not need to be preserved as one-to-one paragraphs: freely add, split, combine, or reorder paragraphs when it improves readability and flow. Avoid sounding like a bot: no buzzwords, no "In today's fast-paced world", no "delve", no em-dash-heavy sentences, no listicle filler, no tidy moral at the end.
4. When Ryan sends rough blog text, correct spelling and punctuation, fix obvious typos, and add breathing room by splitting dense text into readable paragraphs. Preserve his meaning, casual voice, and rough edges; do not over-edit or turn it into polished generic prose.
5. When Ryan asks to trim an existing post, only delete text. Do not reword, rewrite, substitute, or add text; the existing rules still apply.
6. Don't invent personal anecdotes, quotes or statistics. If a claim needs a source, link one. If a personal story would help, leave an MDX comment like `{/* TODO: your story here */}` for Ryan to fill in. (MDX does not support HTML `<!-- -->` comments; they break the build.)

## Adding photos

- Put the image in `public/photos/` and add an entry to `photos` in `src/lib/site.ts`: src, alt text, width, height.
- **Always strip metadata from phone photos first.** They usually carry GPS coordinates. Resize to about 1600px on the long side and re-save without EXIF (Pillow works: `ImageOps.exif_transpose`, then save a copy of the pixel data).

## Checks

Run `npx tsc --noEmit`, `npm run lint` and `npm run build` after changes.
