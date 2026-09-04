import type { MetadataRoute } from "next";
import { metaData } from "./config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: metaData.title,
    short_name: metaData.name,
    description: metaData.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f3f6f4",
    theme_color: "#0f766e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
