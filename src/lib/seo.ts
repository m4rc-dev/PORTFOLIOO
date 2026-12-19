import type { Locale } from "../i18n";

export type SitePage = {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: number;
};

export const siteConfig = {
  name: "Marcelo Cagara",
  shortName: "Marcelo Cagara",
  tagline: "Full-stack developer",
  description:
    "Full-stack web development with React, Next.js, Node.js and PostgreSQL.",
  url: "https://marcelocagara.vercel.app",
  language: "en",
  locale: "en_US",
  themeColor: "#0a0a0a",
  defaultImage: "/marcelo.png",
  twitter: undefined,
  email: "marcelo.devxyz@gmail.com",
  location: {
    city: "Cebu City",
    region: "",
    country: "Philippines",
    countryCode: "PH",
    timezone: "Asia/Manila",
    timezoneLabel: "PHT (UTC+8)",
  },
  currentRole: {
    title: "Full-Stack Developer",
  },
  sameAs: [
    "https://github.com/m4rc-dev",
    "https://www.linkedin.com/in/marcelo-cagara-7813a2430/",
    "https://facebook.com/marcelo.cagara",
  ],
  alumniOf: [
    {
      name: "University of Cebu",
      area: "Information Technology",
      studyType: "Bachelor of Science",
    },
  ],
} as const;

export const canvasCopy = {
  en: {
    title: "Canvas",
    description:
      "Explore Marcelo Cagara's real interface components and localized variants on an interactive canvas.",
  },
  hi: {
    title: "कैनवास",
    description:
      "मिलिंद मिश्रा के इंटरफ़ेस कंपोनेंट और स्थानीयकृत रूप एक इंटरैक्टिव कैनवास पर देखें।",
  },
} as const;

export const canvasSitePage = {
  path: "/canvas",
  changefreq: "monthly",
  priority: 0.4,
} satisfies SitePage;

export function canvasPath(locale: Locale) {
  return locale === "hi" ? "/hi/canvas/" : "/canvas/";
}

export function canvasImagePath(locale: Locale) {
  return `${canvasPath(locale)}og.png`;
}

export function canvasEmbedPath(locale: Locale) {
  return `${canvasPath(locale)}embed/`;
}

export const canvasPlayerSize = { width: 640, height: 640 } as const;

export function buildCanvasSchema(locale: Locale) {
  const copy = canvasCopy[locale];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.shortName} · ${copy.title}`,
    description: copy.description,
    url: new URL(canvasPath(locale), siteConfig.url).href,
    inLanguage: locale,
    author: buildPersonRef(),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  };
}

export const sitePages = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/work", changefreq: "monthly", priority: 0.9 },
  { path: "/blog", changefreq: "weekly", priority: 0.8 },
  { path: "/gist", changefreq: "weekly", priority: 0.8 },
  { path: "/project", changefreq: "monthly", priority: 0.8 },
  { path: "/talks", changefreq: "monthly", priority: 0.7 },
  { path: "/uses", changefreq: "monthly", priority: 0.6 },
  { path: "/contact", changefreq: "monthly", priority: 0.6 },
  { path: "/privacy", changefreq: "monthly", priority: 0.4 },
] satisfies SitePage[];

export const defaultKeywords = [
  "product engineer",
  "design engineer",
  "Web development",
  "frontend engineer",
  "React",
  "motion design",
  "Marcelo Cagara",
];

export function normalizePath(path: string) {
  if (path === "/") return path;
  return path.replace(/\/$/, "");
}

export function getSitePage(path: string) {
  const normalized = normalizePath(path);
  if (normalized === canvasSitePage.path) return canvasSitePage;
  if (normalized.startsWith("/blog/"))
    return { path: normalized, changefreq: "monthly", priority: 0.7 } as const;
  if (normalized.startsWith("/gist/"))
    return { path: normalized, changefreq: "monthly", priority: 0.6 } as const;
  if (normalized.startsWith("/project/"))
    return { path: normalized, changefreq: "monthly", priority: 0.8 } as const;
  return sitePages.find((page) => page.path === normalized);
}

export function getSiteOrigin(site?: URL | null) {
  return new URL(site?.toString() ?? siteConfig.url).origin;
}

export function absoluteUrl(path: string, site?: URL | null) {
  return new URL(path, `${getSiteOrigin(site)}/`).toString();
}

/**
 * Minimal Person reference for embedded `author` fields. Use this inside
 * Article/Blog/etc. schemas so every page points at the same `@id` and the
 * canonical Person entity, instead of re-declaring a free-standing one.
 */
export function buildPersonRef(site?: URL | null) {
  const origin = getSiteOrigin(site);
  return {
    "@type": "Person",
    "@id": `${origin}/#person`,
    name: siteConfig.name,
    url: `${origin}/`,
  };
}

export function buildPersonSchema(site?: URL | null) {
  const origin = getSiteOrigin(site);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${origin}/#person`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    givenName: "Marcelo",
    familyName: "Cagara",
    url: `${origin}/`,
    image: absoluteUrl(siteConfig.defaultImage, site),
    jobTitle: siteConfig.currentRole.title,
    description: siteConfig.description,
    email: `mailto:${siteConfig.email}`,
    knowsAbout: [
      "Full-stack development",
      "REST APIs",
      "React",
      "TypeScript",
      "Python",
      "PHP",
    ],
    alumniOf: siteConfig.alumniOf.map((school) => ({
      "@type": "EducationalOrganization",
      name: school.name,

      department: { "@type": "Organization", name: school.area },
    })),
    homeLocation: { "@type": "City", name: siteConfig.location.city },
    sameAs: [...siteConfig.sameAs],
  };
}

export function buildOrganizationSchema(site?: URL | null) {
  const origin = getSiteOrigin(site);
  const { city, region, country } = siteConfig.location;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: siteConfig.name,
    url: `${origin}/`,
    description: siteConfig.description,
    sameAs: [...siteConfig.sameAs],
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      contactType: "professional inquiries",
      availableLanguage: ["English"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressRegion: region,
      addressCountry: country,
    },
  };
}
export function buildWebsiteSchema(site?: URL | null) {
  const origin = getSiteOrigin(site);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: siteConfig.name,
    url: `${origin}/`,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": `${origin}/#person` },
  };
}

/**
 * Google's recommended type for a personal site homepage. `ProfilePage`
 * paired with `Person` is what drives the Knowledge Panel and gives AI
 * assistants a clear "this is a person" signal to cite.
 */
export function buildProfilePageSchema(site?: URL | null) {
  const origin = getSiteOrigin(site);

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${origin}/#profilepage`,
    url: `${origin}/`,
    name: `${siteConfig.name} · ${siteConfig.currentRole.title}`,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": `${origin}/#website` },
    mainEntity: {
      "@id": `${origin}/#person`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.defaultImage, site),
    },
    about: { "@id": `${origin}/#person` },
  };
}
