// Tells Bing, Yandex and other IndexNow engines about every URL in the live sitemap. Run after a deploy:
//   node scripts/indexnow.mjs
const KEY = "960549bd081cd086029b502433515b79";
const host = "swipeout.app";
const live = await fetch(`https://${host}/${KEY}.txt`).then((r) => r.text());
if (live.trim() !== KEY) throw new Error("key file isn't live yet; deploy first");
const xml = await fetch(`https://${host}/sitemap.xml`).then((r) => r.text());
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
});
console.log(res.status, res.statusText, `${urlList.length} URLs`);
