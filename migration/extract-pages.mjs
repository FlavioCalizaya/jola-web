/** Extrae qué imagen aparece en cada sección de las páginas antiguas. */
import { writeFileSync } from "node:fs";

const BASE = "https://jolaschool.org";
const PAGES = [
  "/",
  "/early-childhood-education/",
  "/elementary-middle-education/",
  "/about-us/",
  "/campus/",
  "/admissions/",
  "/history-of-jola/",
  "/directors-message/",
  "/contact-us/",
  "/es/home-2/",
  "/es/acerca-de-nosotros/",
  "/es/campus-2/",
  "/es/admision/",
];

const clean = (s) =>
  s
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#8211;|&#038;|&amp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const out = [];
for (const path of PAGES) {
  try {
    const res = await fetch(BASE + path, { headers: { "user-agent": "JOLA-migration/1.0" } });
    const html = await res.text();
    const urls = [
      ...new Set(
        [...html.matchAll(/https:\/\/jolaschool\.org\/wp-content\/uploads\/[^"')\s]+?\.(?:jpe?g|png|webp)/gi)].map(
          (m) => m[0].replace(/(-1024x\d+|-768x\d+|-300x\d+|-150x150|-1536x\d+|-2048x\d+)(?=\.)/i, ""),
        ),
      ),
    ];
    const images = urls.map((url) => {
      const idx = html.indexOf(url);
      const before = html.slice(Math.max(0, idx - 6000), idx);
      const headings = [...before.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map((m) => clean(m[1])).filter(Boolean);
      return {
        file: decodeURIComponent(url.split("/").pop()),
        url,
        nearestHeading: headings.at(-1) ?? null,
        context: clean(before).slice(-260),
      };
    });
    out.push({ page: path, title: (html.match(/<title>(.*?)<\/title>/i) || [])[1] ?? "", images });
    console.log(`${path}: ${images.length} imágenes`);
  } catch (error) {
    console.log(`${path}: ERROR ${error.message}`);
  }
}

writeFileSync(new URL("./wordpress-pages.json", import.meta.url), JSON.stringify(out, null, 2), "utf8");
console.log("guardado wordpress-pages.json");
