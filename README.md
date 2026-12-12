# adamsmedberg-dev

My portfolio site, live at [adamsmedberg.dev](https://adamsmedberg.dev). It's built with Next.js 16 (App Router) and React 19, and the content comes from Sanity, with the Sanity Studio built into the site at `/studio`. It's deployed on Vercel.

## Tech stack

- **Framework:** Next.js 16, React 19, React Compiler, TypeScript
- **CMS:** Sanity v6 via `next-sanity`. Content updates appear on the site without a redeploy, through Sanity's Live Content API.
- **Styling:** CSS Modules and global CSS custom properties. There's no CSS framework.
- **Fonts:** Space Grotesk and Space Mono via `next/font`
- **Analytics:** Vercel Analytics

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

- Site: http://localhost:3000
- Studio: http://localhost:3000/studio

### Environment variables

| Variable                           | Description                                                     |
| ---------------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`    | Sanity project ID                                               |
| `NEXT_PUBLIC_SANITY_DATASET`       | Sanity dataset, such as `production`                            |
| `NEXT_PUBLIC_SANITY_API_VERSION`   | Optional. Defaults to the date set in `src/sanity/env.ts`       |
| `SANITY_SERVER_TOKEN`              | Server-side token for live content (`sanityFetch`)              |
| `NEXT_PUBLIC_SANITY_BROWSER_TOKEN` | Browser token for `<SanityLive />` and draft previews           |

Create the tokens in the Sanity project's API settings.

## Scripts

| Command         | What it does                 |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server         |
| `npm run build` | Make a production build      |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Run ESLint                   |

## Project structure

```
src/
  app/
    (site)/            Public site: layout, home page, [slug] project pages, globals.css
    (studio)/studio/   Built-in Sanity Studio
  components/          Header, Footer, Content, SkipLink, StackList
    homePage/          Hero (with the canvas point cloud), Work, About
  sanity/
    schemaTypes/       documents/work.ts, singletons/homePage.ts
    lib/               client, live (sanityFetch), image URL builder, GROQ queries
    helpers/           Image dimension and file asset helpers
    types/             Generated types (do not edit)
public/                Static files, including the resume PDF
```

## Content model

- **Home Page** (singleton): the hero title and intro, the ordered list of featured work, and the About text (rich text).
- **Work**: a project with a title, slug, category, description, tech stack, preview image and rich-text content. Each one gets a page at `/[slug]`.

The order of the work list on the home page comes from the Home Page document.

## Updating Sanity types

After changing a schema or a GROQ query, regenerate the types:

```bash
npx sanity schema extract --path schema.json --force
npx sanity typegen generate
```

This updates `schema.json` and `src/sanity/types/sanity.types.ts`. ESLint skips the generated types file.

## Updating the resume

Replace `public/adam-smedberg-resume.pdf` and keep the same filename. The header's Resume link downloads that file.

## Deployment

Vercel deploys the site on every push to `main`. Content edits made in the Studio appear on the live site without a redeploy. Schema changes go live with the next deploy, because the Studio is part of the app.
