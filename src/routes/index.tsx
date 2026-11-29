import { createFileRoute } from "@tanstack/react-router";
import { SunoWorkspace } from "@/components/SunoWorkspace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suno — Your Voice-First Document Assistant" },
      {
        name: "description",
        content: "Understand anything. Just ask. Suno helps you explore your documents by voice or text.",
      },
      { property: "og:title", content: "Suno — Your Voice-First Document Assistant" },
      {
        property: "og:description",
        content: "Understand anything. Just ask. Ask your documents questions by voice or text.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SunoWorkspace,
});
