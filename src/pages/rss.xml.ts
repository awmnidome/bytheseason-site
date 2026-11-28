import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { publishedPosts } from '../posts';
import { site } from '../site';

export async function GET(context: APIContext) {
  const posts = await publishedPosts();
  return rss({
    title: site.name,
    description: site.tagline,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
    })),
  });
}
