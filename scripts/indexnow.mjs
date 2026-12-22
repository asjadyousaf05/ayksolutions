/**
 * Submit Novalix URLs to IndexNow (Bing, Yandex and other participating
 * engines). Google does not use IndexNow; Search Console remains the
 * Google route.
 *
 * Usage:
 *   node scripts/indexnow.mjs            # every URL in the live sitemap
 *   node scripts/indexnow.mjs <url>...   # only the URLs given
 *
 * The key file must be live at https://www.novalix.tech/<key>.txt first.
 */
const KEY = "1decfc1e3ff33f217c5c6351a420e34b";
const HOST = "www.novalix.tech";

let urlList = process.argv.slice(2);
if (urlList.length === 0) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (urlList.length === 0) throw new Error("No URLs to submit");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs`);
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text());
  process.exit(1);
}
