import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bagay Hotel & Resort Menu",
    short_name: "Bagay Menu",
    description: "Installable QR-code menu for Bagay Hotel & Resort.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f5f1",
    theme_color: "#a51624",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any"
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable"
      }
    ]
  };
}
