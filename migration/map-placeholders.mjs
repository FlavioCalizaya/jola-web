/**
 * Mapeo automático: placeholder de la web nueva -> foto real de jolaschool.org.
 *
 * Criterio: la sección de origen en el sitio antiguo (home/campus/infancia/
 * primaria/historia) + el tamaño de la imagen. Es una propuesta heurística:
 * conviene revisarla en migration/gallery.html.
 */
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE = resolve("public/images/site");
const DEST = resolve("public/images/placeholders");
const BACKUP = resolve("migration/placeholders-backup");

// [placeholder, prefijo del archivo original, confianza, motivo]
const MAP = [
  ["about-hero.jpg", "classmates-working-together-min-scaled", "alta", "Foto de alumnos trabajando juntos"],
  ["academics-hero.jpg", "SmartBoard", "alta", "Pizarra digital del campus"],
  ["admissions-hero.jpg", "student4-1", "media", "Imagen ancha usada en el sitio anterior"],
  ["beyond-arts.jpg", "P1030308", "media", "Foto del campus (galería home)"],
  ["beyond-clubs.jpg", "P1020399", "media", "Foto del campus (galería home)"],
  ["beyond-community.jpg", "WhatsApp-Image", "alta", "Foto del campus usada en /campus"],
  ["beyond-leadership.jpg", "P1030122", "media", "Foto del campus (galería home)"],
  ["beyond-music.jpg", "P1030123", "media", "Foto del campus (galería home)"],
  ["beyond-sports.jpg", "P1030293", "media", "Foto del campus (galería home)"],
  ["campus-arts.jpg", "P1030083", "media", "Foto del campus (galería home)"],
  ["campus-classrooms.jpg", "SmartBoard", "alta", "Aula con pizarra digital"],
  ["campus-music.jpg", "P1020474", "media", "Foto del campus (galería home)"],
  ["campus-outdoor.jpg", "P1020401", "media", "Foto del campus (galería home)"],
  ["campus-robotics.jpg", "P1030386", "media", "Foto del campus (galería home)"],
  ["campus-science.jpg", "P1020468", "media", "Foto del campus (galería home)"],
  ["campus-sports.jpg", "P1030304", "media", "Foto del campus (galería home)"],
  ["campus-students.jpg", "P1030438", "media", "Foto del campus (galería home)"],
  ["contact-hero.jpg", "IMG_20220314", "media", "Foto del colegio"],
  ["director.jpg", "HISTORY2", "alta", "Retrato usado en /directors-message (536x768)"],
  ["experience-arts.jpg", "P1030339", "media", "Foto del campus (galería home)"],
  ["experience-equestrian.jpg", "P1030482", "media", "Foto del campus (galería home)"],
  ["experience-music.jpg", "P1030300", "media", "Foto del campus (galería home)"],
  ["experience-robotics.jpg", "P1030301", "media", "Foto del campus (galería home)"],
  ["experience-science.jpg", "P1030402", "media", "Foto del campus (galería home)"],
  ["experience-sports.jpg", "P1030352", "media", "Foto del campus (galería home)"],
  ["final-cta.jpg", "banner1", "media", "Banner institucional"],
  ["hero-home.jpg", "banner1", "alta", "Banner principal del sitio anterior (1920x821)"],
  ["journey-early-years.jpg", "play-colors-blots-hands-word", "alta", "Imagen usada en /early-childhood-education"],
  ["journey-elementary.jpg", "elementary-school-kids-using-tablet", "alta", "Imagen usada en /elementary-middle-education"],
  ["journey-high.jpg", "interested-students-globe", "media", "Estudiantes con globo terráqueo"],
  ["journey-middle.jpg", "group-children-colored", "alta", "Imagen usada en /elementary-middle-education"],
  ["life-hero.jpg", "group-children-colored", "alta", "Grupo de niños en clase"],
  ["minds.jpg", "asian-boy-typing", "alta", "Estudiante usando computadora"],
  ["og-image.jpg", "classmates-working-together-min-scaled", "alta", "Imagen grande (2560x1706) para redes"],
  ["small-classes.jpg", "classmates-working-together-min1", "alta", "Grupo pequeño de estudiantes"],
  ["souls.jpg", "play-colors-blots-hands-word", "media", "Manos con colores"],
  ["stallions.jpg", "P1030478", "media", "Foto del campus (galería home)"],
  ["story-learning.jpg", "IMG_20220314", "media", "Foto del colegio"],
  ["story-moments.jpg", "IMG_20220418", "media", "Foto del colegio"],
  ["story-stallions.jpg", "P1030445", "media", "Foto del campus (galería home)"],
  ["stories-hero.jpg", "P1030083", "media", "Foto del campus (galería home)"],
  ["what-makes-jola.jpg", "classmates-working-together-min1", "alta", "Alumnos trabajando juntos"],
  ["why-bilingual.jpg", "interested-students-globe", "alta", "Globo terráqueo / internacional"],
  ["why-character.jpg", "play-colors-blots-hands-word", "media", "Actividad creativa"],
  ["why-personalized.jpg", "classmates-working-together-min1", "media", "Atención小 grupos"],
  ["why-small-classes.jpg", "group-children-colored", "media", "Grupo pequeño en clase"],
  ["why-steam.jpg", "SmartBoard", "alta", "Tecnología en el aula"],
  ["why-technology.jpg", "asian-boy-typing", "alta", "Estudiante con computadora"],
];

const siteFiles = readdirSync(SITE);
const placeholderFiles = readdirSync(DEST);

function resolveSource(prefix) {
  const match = siteFiles.find((f) => f.startsWith(prefix) && /\.(jpe?g|png|webp)$/i.test(f));
  if (!match) throw new Error(`No encontré imagen para "${prefix}"`);
  return match;
}

const missingTargets = MAP.filter(([target]) => !placeholderFiles.includes(target)).map(([t]) => t);
if (missingTargets.length) throw new Error(`Placeholders inexistentes: ${missingTargets.join(", ")}`);

mkdirSync(BACKUP, { recursive: true });
for (const f of placeholderFiles) copyFileSync(resolve(DEST, f), resolve(BACKUP, f));

const report = MAP.map(([target, prefix, confidence, note]) => {
  const source = resolveSource(prefix);
  copyFileSync(resolve(SITE, source), resolve(DEST, target));
  return { placeholder: target, source, confidence, note };
});

writeFileSync(
  resolve("migration/placeholder-mapping.json"),
  JSON.stringify(report, null, 2),
  "utf8",
);
console.log(`Aplicadas ${report.length} fotos. Backup de ${placeholderFiles.length} placeholders en migration/placeholders-backup/`);
console.log(`Alta confianza: ${report.filter((r) => r.confidence === "alta").length} | media: ${report.filter((r) => r.confidence === "media").length}`);
