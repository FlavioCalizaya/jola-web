import { readFileSync, writeFileSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync(new URL("./wordpress-media.json", import.meta.url), "utf8").replace(/^\uFEFF/, ""),
);

const images = manifest.filter(
  (m) => m.copied && typeof m.mimeType === "string" && m.mimeType.startsWith("image/"),
);

function category(name) {
  if (/LOGO|Icon|Jola|JOla|cabeza|Pad/i.test(name)) return "Marca y logos";
  if (/^[AEMST]-min\.png$/i.test(name)) return "Áreas (letras)";
  if (/^(P1|IMG_)/i.test(name)) return "Fotos del colegio";
  if (/banner|student4|SmartBoard|WhiteBackground|line-background|HISTORY/i.test(name)) return "Hero y banners";
  return "Stock e ilustraciones";
}

const groups = new Map();
for (const img of images) {
  const cat = category(img.file);
  if (!groups.has(cat)) groups.set(cat, []);
  groups.get(cat).push(img);
}

const order = ["Fotos del colegio", "Hero y banners", "Stock e ilustraciones", "Áreas (letras)", "Marca y logos"];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const cards = [...groups.entries()]
  .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
  .map(([cat, items]) => {
    const html = items
      .sort((a, b) => a.file.localeCompare(b.file))
      .map(
        (i) => `
      <figure class="card" data-name="${esc(i.file)}">
        <a href="../public/images/site/${encodeURIComponent(i.localPath.split("/").pop())}" target="_blank" rel="noreferrer">
          <img loading="lazy" src="../public/images/site/${encodeURIComponent(i.localPath.split("/").pop())}" alt="${esc(i.alt || i.file)}" />
        </a>
        <figcaption>
          <strong>${esc(i.file)}</strong>
          <span>${i.width ?? "?"}×${i.height ?? "?"}px</span>
        </figcaption>
      </figure>`,
      )
      .join("");
    return `<h2 id="${esc(cat)}">${esc(cat)} <small>(${items.length})</small></h2><div class="grid">${html}</div>`;
  })
  .join("\n");

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Fotos de jolaschool.org — inventario</title>
<style>
  :root { color-scheme: light dark; }
  body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f7f8fa; color: #1a202c; }
  h1 { margin: 0 0 4px; font-size: 22px; }
  p.meta { margin: 0 0 20px; color: #4a5568; }
  input[type=search] { width: min(420px, 100%); padding: 8px 12px; border: 1px solid #cbd5e0; border-radius: 8px; font-size: 14px; margin-bottom: 24px; }
  h2 { font-size: 16px; margin: 28px 0 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
  h2 small { color: #718096; font-weight: 400; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 14px; }
  .card { margin: 0; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; background: #edf2f7; }
  figcaption { padding: 8px 10px; display: flex; flex-direction: column; gap: 2px; }
  figcaption strong { font-size: 11px; word-break: break-all; font-weight: 600; }
  figcaption span { font-size: 11px; color: #718096; }
  @media (prefers-color-scheme: dark) {
    body { background: #111317; color: #e6e8eb; }
    .card { background: #1b1e24; border-color: #2b3038; }
    h2 { border-color: #2b3038; }
    input[type=search] { background: #1b1e24; color: #e6e8eb; border-color: #2b3038; }
    p.meta, figcaption span { color: #9aa3ad; }
  }
</style>
</head>
<body>
  <h1>Fotos de jolaschool.org</h1>
  <p class="meta">${images.length} imágenes descargadas desde la biblioteca de WordPress (${(images.length / images.length * 100).toFixed(0)}% del total). Clic en una imagen para verla completa.</p>
  <input type="search" id="q" placeholder="Filtrar por nombre…" autocomplete="off" />
  ${cards}
  <script>
    const q = document.getElementById('q');
    q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase();
      document.querySelectorAll('.card').forEach((c) => {
        c.style.display = c.dataset.name.toLowerCase().includes(v) ? '' : 'none';
      });
      document.querySelectorAll('h2').forEach((h) => {
        const grid = h.nextElementSibling;
        const any = [...grid.querySelectorAll('.card')].some((c) => c.style.display !== 'none');
        h.style.display = any ? '' : 'none';
        grid.style.display = any ? '' : 'none';
      });
    });
  </script>
</body>
</html>`;

writeFileSync(new URL("./gallery.html", import.meta.url), html, "utf8");
console.log(`gallery.html generado con ${images.length} imágenes`);
