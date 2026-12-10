import { createFileRoute } from "@tanstack/react-router";
import asset from "@/assets/snowrider.html.asset.json";

// The page is too large to keep in the repository, so it is stored as an asset
// and streamed here as a normal same-site page (the asset host itself sends it
// as a download with scripts blocked).
export const Route = createFileRoute("/games/snowrider.html")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const upstream = await fetch(new URL(asset.url, request.url));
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
