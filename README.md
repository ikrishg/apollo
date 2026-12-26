# Apollo

A small static blog built with Astro: markdown posts, almost no JavaScript, an RSS feed and a sitemap.

> **Status: archived project.** This was the source of Krish Gupta's blog at `blog.krishg.com`, which does not currently answer. It is kept as a reference for an Astro content-collections blog and is no longer developed. Krish's current site is [krishg.com](https://krishg.com).

![A screenshot of the Apollo website](.github/screenshot.png)

Apollo is a tiny blog built with Astro. The goal is to have a small tiny bundle size, near zero javascript, and an elegant design. The blogs are stored as markdown files in the repository itself.
## Introduction

Posts live in `src/content/blog` as markdown with frontmatter. Pages are fully static. Dark mode follows the system setting.

## Tech stack

- [Astro](https://astro.build/) - Static site generator.
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework.
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript.

### Astro

This uses Astro [content collections](https://docs.astro.build/en/guides/content-collections/) API to manage the blog articles. The articles are stored in as markdown in `src/content/blog`. There is frontmatter, but that is taken care of by Astro.

There are two types of SSG routes created:

| Route        | Description                                                        |
| ------------ | ------------------------------------------------------------------ |
| `/[number]`  | Paginated list of articles (12 per page), from `/2`. Page 1 is `/`. |
| `/[slug]`    | Individual article page.                                           |

It uses [Astro's RSS integration](https://docs.astro.build/en/recipes/rss/) to generate an RSS feed for the blog.

The [Fonts API](https://docs.astro.build/en/reference/configuration-reference/#fonts) is used to load fonts from Google Fonts. It has `optimizedFallbacks` disabled, because it was switching fonts after load which was jarring.


### Hosting

It builds to plain static files (`pnpm build` writes `dist/`), so any static host works. Set `SITE_URL` at build time so canonical URLs, the sitemap and the RSS feed use your domain.

## Running locally

1. Clone the repository:

   ```bash
   git clone https://github.com/ikrishg/apollo.git
   ```
2. Navigate to the project directory:

   ```bash
   cd apollo
    ```

3. Install dependencies:

    ```bash
    pnpm install
    ```

4. Run the development server:

   ```bash
   pnpm dev
   ```

   Needs Node 22.23.4 or newer. `pnpm check` type-checks and `pnpm build` builds.

Requires Node 22.12 or newer. `pnpm check` type-checks, `pnpm build` builds.

## License

This source code for this project is licensed under the [MIT License](LICENSE). Feel free to use, modify, and distribute it as per the terms of the license. However, the blogs on the website/in the repository are my original work and are protected under copyright law. Please do not use or reproduce them without my permission.
