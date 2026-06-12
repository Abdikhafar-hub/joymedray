import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { SOLUTIONS } from "@/lib/solutions";

const BASE_URL = ""; // TODO: replace with project URL once a domain is set.

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly" | "daily";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/solutions", changefreq: "monthly", priority: "0.9" },
          ...SOLUTIONS.map((s) => ({
            path: `/solutions/${s.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/products", changefreq: "weekly", priority: "0.9" },
          { path: "/industries", changefreq: "monthly", priority: "0.7" },
          { path: "/projects", changefreq: "monthly", priority: "0.8" },
          { path: "/manufacturers", changefreq: "monthly", priority: "0.7" },
          { path: "/biomedical-engineering", changefreq: "monthly", priority: "0.8" },
          { path: "/resources", changefreq: "weekly", priority: "0.6" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/request-quotation", changefreq: "monthly", priority: "0.8" },
        ];

        const urls = entries
          .map(
            (e) =>
              `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
