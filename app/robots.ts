import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://afterthebeepstudio.ca/sitemap.xml",
    host: "https://afterthebeepstudio.ca",
  };
}
