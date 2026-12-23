import type { MetadataRoute } from "next";

const SITE_URL = "https://cosmo.6x7.gr";

// Crawlers that fetch thousands of pages and send nobody back; vercel.json also denies them.
const BLOCKED_BOTS = ["meta-webindexer", "SERankingBacklinksBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BLOCKED_BOTS, disallow: "/" },
      {
        userAgent: "*",
        allow: ["/", "/login", "/register"],
        disallow: [
          "/api/",
          "/auth/",
          "/onboarding",
          "/admin",
          "/dashboard",
          "/forums",
          "/goals",
          "/libraries",
          "/membership",
          "/notifications",
          "/profile",
          "/settings",
          "/stories",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
