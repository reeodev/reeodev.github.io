export function sitemapResponse(xml: string) {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n${xml}\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
