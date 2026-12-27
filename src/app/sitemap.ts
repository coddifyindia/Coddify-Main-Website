import type { MetadataRoute } from "next";
import { sitePages } from "@/content/pages";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map(({ path }) => ({ url: path === "/" ? site.url : `${site.url}${path}` }));
}
