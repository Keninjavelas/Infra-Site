import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://inframind.example.com", // Replace with actual domain upon deployment
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
