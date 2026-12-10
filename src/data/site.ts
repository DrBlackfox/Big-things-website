// Sitewide constants — single source of truth for contact info, canonical URLs
// and shared metadata. Consumed by the footer, contact page, JSON-LD scripts
// and the sitemap route.

export const SITE = {
  name: "Big Things Decoration",
  baseUrl: "https://www.bigthings.tn",
  description:
    "Big Things Decoration conçoit et réalise des stands d'exposition sur mesure, la communication événementielle hybride, l'enseignerie et les caissons lumineux.",
} as const;

export const CONTACT = {
  address: "10 Rue Ammar Ben Yesser, Radès, Tunisie",
  phone: "+216 20 771 990",
  phoneHref: "tel:+21620771990",
  email: "contact@bigthings.tn",
  emailHref: "mailto:contact@bigthings.tn",
  manager: "Walid Darhoumi",
} as const;

export const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/bigthingsdecoration" },
  { name: "Facebook", href: "https://www.facebook.com/BigThingsDecorations" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/big-things-decoration" },
  { name: "TikTok", href: "https://www.tiktok.com/@bigthings.decorati" },
] as const;

/** Absolute URL for canonical / og:url. */
export const abs = (path: string) => `${SITE.baseUrl}${path}`;
