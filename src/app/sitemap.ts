import { MetadataRoute } from "next";
import { SITE_URL, SUPPORTED_LANGS, localizedPath } from "@/lib/siteConfig";

const PUBLIC_ROUTES = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1.0 },
  { path: "/academics", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/attendance-safety", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/intelligence", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/ecosystem", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01");

  return PUBLIC_ROUTES.flatMap((route) =>
    SUPPORTED_LANGS.map((lang) => ({
      url: `${SITE_URL}${localizedPath(lang, route.path)}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          ar: `${SITE_URL}${localizedPath("ar", route.path)}`,
          en: `${SITE_URL}${localizedPath("en", route.path)}`,
        },
      },
    }))
  );
}
