import type { MetadataRoute } from "next";
import { talents } from "@/data/talents";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/services",
    "/plan",
    "/booking-guide",
    "/privacy",
    ...talents.map(({ slug }) => `/talent/${slug}`),
  ].map((path) => ({ url: `https://timelessvoice.studio${path}` }));
}
