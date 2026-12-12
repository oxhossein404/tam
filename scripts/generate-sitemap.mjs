
import { writeFileSync, mkdirSync } from "node:fs";

const SITE_URL = "https://quran.natiq.net";

const urls = [
  `${SITE_URL}/search`,
  ...Array.from(
    { length: 114 },
    (_, index) => `${SITE_URL}/surah/u${index + 1}`
  ),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join("\n")}
</urlset>`;

mkdirSync("public", { recursive: true });
writeFileSync("public/sitemap.xml", sitemap, "utf8");

console.log("Sitemap generated successfully!");