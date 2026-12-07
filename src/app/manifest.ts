import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Confidence Okwelle — Law, Data & AI",
    short_name: "C. Okwelle",
    description:
      "Portfolio of Confidence Okwelle — legal practitioner and developing AI engineer working across law, data and artificial intelligence.",
    start_url: "/",
    display: "standalone",
    background_color: "#04060d",
    theme_color: "#04060d",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
