import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const pages = ['', 'about/', 'research/', 'writing/', 'notes/', 'contact/'];
const collections = ['writing', 'notes'] as const;

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error('Set the Astro site URL to generate the sitemap.');
  }

  const baseUrl = new URL(import.meta.env.BASE_URL, site);
  const articlePages = await Promise.all(collections.map(async (collection) => {
    const entries = await getCollection(collection, ({ data }) => !data.draft);
    return entries.map(({ id }) => collection + '/' + id + '/');
  }));

  const urls = [...pages, ...articlePages.flat()].map((page) => {
    const url = new URL(page, baseUrl).href.replaceAll('&', '&amp;');
    return '  <url><loc>' + url + '</loc></url>';
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
