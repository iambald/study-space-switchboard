<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Calculator logic lives in `src/lib/calculator.ts` as a pure `pressKey` reducer, tested in `src/test/calculator.test.ts`; the component only renders. Why: keeps the maths testable.
- The new-tab launcher is `src/lib/open-home-tab.ts` and is only called from click/key handlers. Why: browsers block new tabs opened outside a user action.
- The launcher opens only from the calculator passcode check (`isUnlock` in `src/lib/calculator.ts`), and after opening the tab it `location.replace`s the cover page to an outside site. Why: the owner wants the cover page to behave as a plain calculator and leave no trace in the original tab.
- `public/arcade.html` names its list and functions as flashcards (`FLASHCARDS`, `openFlashcard`), but files stay under `/games/`. Why: the Snow Rider route and ad stand-in depend on that path.
- `/games/snowrider.html` is a server route (`src/routes/games/snowrider[.]html.ts`, with `/snowrider.html` redirecting to it) that streams the asset in `src/assets/snowrider.html.asset.json`. Why: the file exceeds the 10 MB per-file repo limit, and the asset host serves it as a download with scripts blocked.
- `public/games/js/main.min.js` is a stand-in for the GameDistribution ad SDK that the game requests at `js/main.min.js` relative to its own page, so it must sit beside the game's route; it must keep `gdsdk.AdType`. Why: the loader lives inside the compressed game asset, and the game reads `gdsdk.AdType` before calling the ad functions.
- Game pages over 10 MB are stored as assets in `src/assets/games/<file name>.asset.json` and streamed by `src/routes/games/$file.ts`; smaller ones are plain files in `public/games/`. Why: the repo rejects larger files and the host does not serve very large static files. Covers live in `public/games/game pics/`, named after the game file.
- A game that loads its build from an outside CDN gets those files copied into `public/games/<game>/` and its page pointed at them with relative paths, with ad/analytics script tags removed. Why: the owner wants every flashcard to run with no outside downloads.
