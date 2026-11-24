import { getCollection, type CollectionEntry } from 'astro:content';
import data from '../data/site.json';

export type Part = CollectionEntry<'parts'>;
export type Series = (typeof data.series)[number];

export const levels = data.levels;
export const tracks = data.tracks;
export const series: Series[] = data.series;

/** Build a URL inside the site, respecting the configured base path. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const seriesIdOf = (p: Part) => p.id.split('/')[0];
export const slugOf = (p: Part) => p.id.split('/')[1].replace(/^\d+-/, '');
export const partUrl = (p: Part) => url(`${seriesIdOf(p)}/${slugOf(p)}/`);
export const seriesUrl = (id: string) => url(`${id}/`);
export const partKey = (p: Part) => `${seriesIdOf(p)}-${p.data.part}`;
export const seriesById = (id: string) => series.find((s) => s.id === id)!;

let cache: Part[] | undefined;

/** Every part, in reading order: series order from site.json, then part number. */
export async function allParts(): Promise<Part[]> {
  if (!cache) {
    const order = new Map(series.map((s, i) => [s.id, i]));
    const list = await getCollection('parts');
    for (const p of list) {
      if (!order.has(seriesIdOf(p))) throw new Error(`Part ${p.id} belongs to a series missing from site.json`);
    }
    cache = list.sort((a, b) => order.get(seriesIdOf(a))! - order.get(seriesIdOf(b))! || a.data.part - b.data.part);
  }
  return cache;
}

export async function partsOf(id: string): Promise<Part[]> {
  return (await allParts()).filter((p) => seriesIdOf(p) === id);
}

/** Plain text from an HTML string, for descriptions and the search index. */
export function plainText(html = ''): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
