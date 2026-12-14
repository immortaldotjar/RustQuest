import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Lets browsers install Rust Quest as an app. The logo is one file; the version code makes browsers refresh it.
export default function manifest(): MetadataRoute.Manifest {
  const logo = `/logo.png?v=${process.env.NEXT_PUBLIC_LOGO_V}`;
  return {
    name: "Rust Quest",
    short_name: "Rust Quest",
    description: "Free, playful Rust lessons with quizzes, coding tasks and projects. Works offline.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#ffd23f",
    icons: [
      { src: logo, sizes: "192x192 256x256 512x512", type: "image/png", purpose: "any" },
    ],
  };
}
