import { createFileRoute } from "@tanstack/react-router";
import offlineFlight from "@/assets/games/clrealflightsim-offline.html.asset.json";

type Pointer = { url: string };

// Game pages over the 10 MB per-file repo limit are stored as assets under
// src/assets/games/<file name>.asset.json and streamed here as same-site pages
// (the asset host itself sends them as downloads with scripts blocked).
// Smaller games are plain files in public/games and never reach this route.
const pointers = import.meta.glob<Pointer>("../../assets/games/*.asset.json", {
  eager: true,
  import: "default",
});

const byName = new Map<string, string>();
for (const [path, pointer] of Object.entries(pointers)) {
  const name = path.split("/").pop()?.replace(/\.asset\.json$/, "");
  if (name) byName.set(name, pointer.url);
}
// Keep the new replacement in the served module graph during preview updates.
byName.set("clrealflightsim-offline.html", offlineFlight.url);

export const Route = createFileRoute("/games/$file")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const url = byName.get(params.file);
        if (!url) return new Response("Not found", { status: 404 });
        const upstream = await fetch(new URL(url, request.url));
        if (!upstream.ok || !upstream.body) {
          return new Response("Not found", { status: 404 });
        }
        return new Response(upstream.body, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
