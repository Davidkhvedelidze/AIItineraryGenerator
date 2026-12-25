const site = "https://tripmategeorgia.com";
const query = '*[_type == "blogPost" && defined(slug.current)]{"slug": slug.current}';
const sanityUrl = new URL("https://fsb01gwc.api.sanity.io/v2026-05-05/data/query/production");
sanityUrl.searchParams.set("query", query);
sanityUrl.searchParams.set("perspective", "published");

async function requireOk(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  return response;
}

const [response, sitemap] = await Promise.all([
  requireOk(sanityUrl).then((r) => r.json()),
  requireOk(`${site}/sitemap.xml`).then((r) => r.text()),
]);
if (!Array.isArray(response.result)) throw new Error("Invalid Sanity response");
const published = new Set(response.result.map(({ slug }) => `${site}/blog/${slug}`));
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((match) => match[1].trim()));
const sitemapBlogs = [...sitemapUrls].filter((url) => url.startsWith(`${site}/blog/`));
const missing = [...published].filter((url) => !sitemapUrls.has(url));
const unexpected = sitemapBlogs.filter((url) => !published.has(url));
console.log(`Published blog URLs: ${published.size}; sitemap blog URLs: ${sitemapBlogs.length}`);
if (missing.length || unexpected.length) {
  if (missing.length) console.error(`Missing from sitemap:\n${missing.join("\n")}`);
  if (unexpected.length) console.error(`Not in published Sanity documents:\n${unexpected.join("\n")}`);
  process.exitCode = 1;
}
