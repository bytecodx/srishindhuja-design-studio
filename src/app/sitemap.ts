import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.URL?.trim() ||
    "https://srishindhuja-design-studio.netlify.app";

  const routes = [
    "",
    "/shop",
    "/kids",
    "/women",
    "/six-yards",
    "/men",
    "/new-arrivals",
    "/lookbook",
    "/my-story",
    "/reviews",
    "/contact",
    "/faq",
    "/shipping",
    "/privacy",
    "/terms",
    "/refund-policy",
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/shop" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/shop" ? 0.9 : 0.7,
  }));
}
