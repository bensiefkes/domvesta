# Sitemap findings: https://domvesta.de/ (2026-10-30)

Discovery script: declared=[], found=[]; /sitemap.xml, /sitemap_index.xml, /sitemap-index.xml, /wp-sitemap.xml all 404; robots.txt 404.
public/ has no robots.txt or sitemap. Impressum/Datenschutz use src/layouts/LegalPage.astro with `<meta name="robots" content="noindex, follow">` (line 40).

## Findings (severity ranked)
1. MEDIUM - No sitemap.xml (all candidates 404). Impact is small for 3 URLs; value is Search Console submission and lastmod.
2. MEDIUM - No robots.txt (404). No crawl harm, but no Sitemap: reference and Google logs a robots fetch error state. Add it.
3. INFO - Legal pages are noindex, so they must NOT be in the sitemap (noindex URLs in a sitemap = conflicting signal, High per check table). Sitemap should contain only https://domvesta.de/.
4. INFO - Do not add priority/changefreq (ignored by Google).
5. INFO - Quality gates (location pages, size limits) not applicable.

## Recommendation
Hand-written public/sitemap.xml with 1 URL. Skip @astrojs/sitemap: it would include the noindex legal pages unless filtered (`filter`), adds a dependency, and the site has one indexable page. Revisit when indexable pages are added; then use the integration with `filter: p => !/impressum|datenschutz/.test(p)` and `serialize` for lastmod. Also an endpoint (src/pages/sitemap.xml.ts) is unnecessary overhead. Trade-off: lastmod in a static file must be updated manually on significant content changes (index.astro last changed 2026-10-29).
Do not Disallow legal pages in robots.txt: noindex only works if crawlable.

## public/sitemap.xml
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://domvesta.de/</loc>
    <lastmod>2026-10-29</lastmod>
  </url>
</urlset>
```

## public/robots.txt
```
User-agent: *
Allow: /

Sitemap: https://domvesta.de/sitemap.xml
```

## Next steps
Deploy, verify both return 200, submit sitemap in Search Console (domain property), confirm "Success" status.
