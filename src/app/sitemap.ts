import type { MetadataRoute } from "next";

import { SITE } from "@/lib/site";

const ROUTES = [
  "",
  "/product",
  "/solutions",
  "/customers",
  "/pricing",
  "/changelog",
  "/newsletter",
  "/about",
  "/demo",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: path === "/changelog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
