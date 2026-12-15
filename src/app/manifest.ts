import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QuizBot — Knowledge Arena",
    short_name: "QuizBot",
    description: "Bilimingizni sinang. O'rganing. Yangi marralarni zabt eting.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#151126",
    theme_color: "#6D28D9",
    icons: [
      { src: "/icon-192.svg", sizes: "192x192", type: "image/svg+xml" },
      { src: "/icon-512.svg", sizes: "512x512", type: "image/svg+xml" },
      { src: "/icon-maskable.svg", sizes: "512x512", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
