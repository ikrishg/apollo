import { getCollection } from 'astro:content';
import { config } from '~shared';

/** Published posts, newest first. Drafts only show up in `astro dev`. */
export async function getPosts() {
  const posts = await getCollection(
    'blog',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );

  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getPages() {
  const posts = await getPosts();
  const { pageSize } = config.blogs;

  return Array.from({ length: Math.ceil(posts.length / pageSize) }, (_, i) =>
    posts.slice(i * pageSize, (i + 1) * pageSize),
  );
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
