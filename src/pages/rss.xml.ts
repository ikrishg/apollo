import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '~lib/blog';
import { description, title } from '~shared';

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title,
    description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      link: `/${post.id}/`,
      description: post.data.description,
      categories: post.data.tags,
      pubDate: post.data.date,
    })),
  });
}
