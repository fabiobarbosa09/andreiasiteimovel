import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Link House Visitas",
    short_name: "Link House",
    description:
      "App instalavel para imoveis, visitas, aprovacoes de proprietarios e relatorios de feedback.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#f8fbff",
    theme_color: "#f8fbff",
    orientation: "portrait",
    lang: "pt-BR",
    categories: ["business", "productivity", "lifestyle"],
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
