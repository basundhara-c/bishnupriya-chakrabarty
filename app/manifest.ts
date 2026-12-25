import type { MetadataRoute } from "next";
import { name } from "@/lib/music";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name,
    short_name: "Bishnupriya",
    start_url: "/",
    display: "browser",
    background_color: "#fffaef",
    theme_color: "#fffaef",
    icons: [192, 512].map((width) => ({
      src: `/icon-${width}.png`,
      sizes: `${width}x${width}`,
      type: "image/png",
    })),
  };
}
