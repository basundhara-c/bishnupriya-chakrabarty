import type { MetadataRoute } from "next";
import { embed, poster, tracks } from "@/lib/music";
import { origin, seconds, urlFor } from "@/lib/seo";

// Next interpolates video fields directly into the generated XML.
const xml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${origin}/`, images: [`${origin}/bishnupriya.webp`, `${origin}/river.webp`] },
    ...tracks.map((t) => ({
      url: urlFor(t),
      videos: [
        {
          title: xml(t.title),
          description: xml(t.credits),
          thumbnail_loc: origin + poster(t),
          player_loc: embed(t),
          duration: seconds(t),
          publication_date: t.published,
        },
      ],
    })),
  ];
}
