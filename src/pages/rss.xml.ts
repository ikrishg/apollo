import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { getPosts } from '~lib/blog';
import { description, title } from '~shared';

/**
 * Feed readers need absolute URLs. Only attributes inside tags are touched.
 * `#` links stay as they are, so footnotes jump within the item.
 */
function absolutise(html: string, base: URL) {
  const abs = (url: string) => new URL(url, base).href;

  return html.replace(/<[a-z][^>]*>/gi, (tag) =>
    tag
      .replace(/ (src|href)="(\/[^"]*)"/g, (_, name, url) => ` ${name}="${abs(url)}"`)
      .replace(/ srcset="([^"]*)"/g, (_, set: string) =>
        ` srcset="${set.split(', ').map((part) => part.replace(/^\S+/, abs)).join(', ')}"`,
      ),
  );
}

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const container = await AstroContainer.create();

  return rss({
    title,
    description,
    site: context.site!,
    // Item links double as GUIDs. They have no trailing slash, as in the old
    // feed, so that readers do not show every post again.
    trailingSlash: false,
    items: await Promise.all(
      posts.map(async (post) => {
        const link = `/${post.id}`;
        // post.rendered.html still holds unresolved image placeholders.
        const { Content } = await render(post);
        const html = await container.renderToString(Content);

        return {
          title: post.data.title,
          link,
          description: post.data.description,
          content: absolutise(html, new URL(link, context.site)),
          categories: post.data.tags,
          pubDate: post.data.date,
        };
      }),
    ),
  });
}
