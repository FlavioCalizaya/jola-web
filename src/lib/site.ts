/**
 * Public site configuration.
 *
 * Values are read from environment variables when present. The real JOLA
 * contact details are used as defaults so the public site always renders the
 * correct information, even before a production `.env` is supplied.
 */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

const defaultAddress =
  "Calle Santiaguilla casi Cuba, Tiquipaya, Cochabamba, Bolivia";
const defaultPhone = "+591 75472182";
const defaultContactEmail = "admissions@jolaschool.edu.bo";
const defaultAdmissionsEmail = "admissions@jolaschool.edu.bo";
const defaultWhatsapp = "59175472182";
const defaultCoordinates = {
  latitude: -17.350246,
  longitude: -66.213632,
};

const latitude =
  Number(process.env.NEXT_PUBLIC_MAP_LAT?.trim()) ||
  defaultCoordinates.latitude;
const longitude =
  Number(process.env.NEXT_PUBLIC_MAP_LNG?.trim()) ||
  defaultCoordinates.longitude;

const defaultMapUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
const mapEmbedUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&t=m&z=17&output=embed&iwloc=near`;

export const siteConfig = {
  name: "JOLA School",
  shortName: "JOLA",
  tagline: "Challenging Minds. Nurturing Souls.",
  url: rawSiteUrl.replace(/\/+$/, ""),
  location: {
    city: "Cochabamba",
    locality: "Tiquipaya",
    region: "Cochabamba",
    country: "Bolivia",
    countryCode: "BO",
  },
  address: {
    street: "Calle Santiaguilla casi Cuba",
    locality: "Tiquipaya",
    region: "Cochabamba",
    country: "Bolivia",
    countryCode: "BO",
  },
  geo: {
    latitude,
    longitude,
  },
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "16:00",
    label: "Monday – Friday, 08:00 – 16:00",
    schema: "Mo-Fr 08:00-16:00",
  },
  addressLine:
    process.env.NEXT_PUBLIC_CONTACT_ADDRESS_LINE?.trim() || defaultAddress,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || defaultPhone,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || defaultContactEmail,
  admissionsEmail:
    process.env.NEXT_PUBLIC_ADMISSIONS_EMAIL?.trim() ||
    defaultAdmissionsEmail,
  /** International WhatsApp number (digits only) for direct wa.me links. */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || defaultWhatsapp,
  mapUrl: process.env.NEXT_PUBLIC_MAP_URL?.trim() || defaultMapUrl,
  mapEmbedUrl,
  heroVideoUrl: process.env.NEXT_PUBLIC_HERO_VIDEO_URL?.trim() || null,
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || null,
  social: [
    {
      key: "instagram" as const,
      label: "Instagram",
      url: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || null,
    },
    {
      key: "facebook" as const,
      label: "Facebook",
      url: process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() || null,
    },
    {
      key: "youtube" as const,
      label: "YouTube",
      url:
        process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() ||
        "https://www.youtube.com/channel/UCi1FKFRqKMT0GKv1JBkv5Xg",
    },
  ],
};

export type SocialKey = (typeof siteConfig.social)[number]["key"];

export function absoluteUrl(path = "") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

/** Deep link that opens a WhatsApp chat with the school (with a prefilled message). */
export function whatsappLink(message?: string) {
  if (!siteConfig.whatsappNumber) return null;
  const base = `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const hasConfirmedContact = {
  phone: Boolean(siteConfig.phone),
  email: Boolean(siteConfig.email),
  admissionsEmail: Boolean(siteConfig.admissionsEmail),
  whatsapp: Boolean(siteConfig.whatsappNumber),
  address: Boolean(siteConfig.addressLine),
  social: siteConfig.social.some((item) => Boolean(item.url)),
};
