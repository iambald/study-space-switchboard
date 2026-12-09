import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Calculator } from "@/components/Calculator";
import { openHomeTab } from "@/lib/open-home-tab";

const TITLE = "Study Desk — Search and calculator";
const DESCRIPTION = "A quiet study page with a search bar and a simple calculator.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 bg-background px-4 py-16">
      <header className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Study Desk</p>
        <h1 className="mt-3 font-display text-5xl text-foreground sm:text-6xl">
          What are you studying today?
        </h1>
      </header>

      <form
        role="search"
        className="w-full max-w-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="relative block">
          <span className="sr-only">Search</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            placeholder="Search notes, topics, formulas…"
            onClick={() => openHomeTab()}
            className="h-14 w-full rounded-full border border-border bg-card pl-13 pr-6 text-base text-foreground shadow-soft placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </label>
      </form>

      <Calculator onEquals={() => openHomeTab()} />
    </main>
  );
}
