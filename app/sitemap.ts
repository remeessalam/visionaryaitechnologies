import type { MetadataRoute } from "next";
import { company } from "@/lib/content";

export const dynamic = "force-static";

const paths = ["", "service/", "project/", "about/", "contact/", "web-development/", "app-development/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${company.url}/${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
