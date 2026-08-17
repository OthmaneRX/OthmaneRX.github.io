import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { path } from '../../i18n/routes';
import { getLocalized, pick, slugOf } from '../../i18n/utils';
import profile from '../../data/profile.json';
import site from '../../data/site.json';

/** English RSS feed. French counterpart: /rss.xml */
export async function GET(context: APIContext) {
  const articles = (await getLocalized('posts', 'en'))
    .filter((article) => !article.data.brouillon)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: `${profile.nom} — Blog`,
    description: pick(site.description, 'en'),
    site: context.site ?? site.url,
    items: articles.map((article) => ({
      title: article.data.titre,
      description: article.data.resume,
      pubDate: article.data.date,
      link: path('en', 'blog', slugOf(article)),
      categories: article.data.tags,
    })),
    customData: '<language>en-GB</language>',
  });
}
