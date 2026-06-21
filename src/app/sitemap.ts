import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

const SITE = "https://luno-web-sigma.vercel.app";
const ROUTES = ["", "/privacy", "/support", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return locales.flatMap((locale) =>
    ROUTES.map((route) => ({
      url: `${SITE}/${locale}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${SITE}/${l}${route}`]),
        ),
      },
    })),
  );
}
