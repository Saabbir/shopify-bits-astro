import { allParts, partUrl, seriesIdOf, seriesById, plainText } from '../lib/site';

// One entry per part: url, series title, part number, title, plain text. Loaded by the search box on first use.
export async function GET() {
  const parts = await allParts();
  const data = parts.map((p) => ({
    u: partUrl(p),
    s: seriesById(seriesIdOf(p)).title,
    n: p.data.part,
    t: p.data.title,
    x: plainText(`${p.data.heading ?? ''} ${p.data.lede ?? ''} ${p.rendered?.html ?? ''}`)
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
