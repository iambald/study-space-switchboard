const COVER_URL = "https://google.com";

/**
 * Opens a new about:blank tab titled "Home" and fills it with a full-screen,
 * borderless iframe pointing at /arcade.html. Must be called from a click
 * or key press, or the browser blocks the new tab. Once the tab is open, this
 * page replaces itself with Google so the site leaves the original tab and its
 * Back history.
 *
 * The tab's page is written as a complete standards-mode document: an iframe
 * appended to the bare about:blank page (quirks mode) left the game's canvas black.
 */
export function openHomeTab(): Window | null {
  const tab = window.open("about:blank", "_blank");
  if (!tab) return null;

  const src = window.location.origin + "/arcade.html";
  const doc = tab.document;
  doc.open();
  doc.write(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Home</title>` +
      `<style>html,body{height:100%;margin:0;overflow:hidden;background:#000}` +
      `iframe{position:fixed;inset:0;width:100vw;height:100vh;border:0;margin:0;padding:0;display:block}</style>` +
      `</head><body><iframe src="${src}" title="Home" allow="fullscreen; autoplay; gamepad; focus-without-user-activation"></iframe></body></html>`,
  );
  doc.close();
  window.location.replace(COVER_URL);
  return tab;
}
