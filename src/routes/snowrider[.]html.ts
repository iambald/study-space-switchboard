import { createFileRoute } from "@tanstack/react-router";

// The game moved to /games/snowrider.html; keep the old address working.
export const Route = createFileRoute("/snowrider.html")({
  server: {
    handlers: {
      GET: ({ request }) =>
        Response.redirect(new URL("/games/snowrider.html", request.url), 308),
    },
  },
});
