/**
 * Academic detail pages.
 *
 * Both educational stages (Early Years, Elementary, ...) and academic areas
 * (English, STEAM, ...) get their own dedicated page under `/academics/[slug]`.
 * Keeping the slugs in one place lets the navigation, the home cards and the
 * detail routes stay in sync.
 */

export const academicDetailSlugs = [
  // Educational stages
  "early-years",
  "elementary",
  "middle-school",
  "high-school",
  // Academic areas
  "english",
  "mathematics",
  "science",
  "social-studies",
  "reading",
  "steam",
  "technology",
  "arts",
  "self-society",
  // Cross-curricular approach
  "small-classes",
] as const;

export type AcademicDetailSlug = (typeof academicDetailSlugs)[number];
export type AcademicDetailKind = "stage" | "area" | "approach";

export function isAcademicDetailSlug(value: string): value is AcademicDetailSlug {
  return (academicDetailSlugs as readonly string[]).includes(value);
}

/** Convert the camelCase keys used in messages (e.g. `selfSociety`) to URL slugs. */
export function academicSlug(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9-]/g, "")
    .toLowerCase();
}

export function academicHref(key: string) {
  return `/academics/${academicSlug(key)}`;
}

export const academicDetailKind: Record<AcademicDetailSlug, AcademicDetailKind> = {
  "early-years": "stage",
  elementary: "stage",
  "middle-school": "stage",
  "high-school": "stage",
  english: "area",
  mathematics: "area",
  science: "area",
  "social-studies": "area",
  reading: "area",
  steam: "area",
  technology: "area",
  arts: "area",
  "self-society": "area",
  "small-classes": "approach",
};

export const academicDetailImages: Record<AcademicDetailSlug, string> = {
  "early-years": "/images/early-childhood/early-childhood-04.jpeg",
  elementary: "/images/elementary/elementary-08.jpeg",
  "middle-school": "/images/middle-school/middle-school-03.jpeg",
  "high-school": "/images/high-school/high-school-14.jpeg",
  english: "/images/elementary/elementary-23.jpeg",
  mathematics: "/images/middle-school/middle-school-07.jpeg",
  science: "/images/steam/steam-03.jpeg",
  "social-studies": "/images/high-school/high-school-05.jpeg",
  reading: "/images/early-childhood/early-childhood-05.jpeg",
  steam: "/images/steam/steam-03.jpeg",
  technology: "/images/technology/technology-04.jpeg",
  arts: "/images/elementary/elementary-09.jpeg",
  "self-society": "/images/middle-school/middle-school-08.jpeg",
  "small-classes": "/images/early-childhood/early-childhood-12.jpeg",
};
