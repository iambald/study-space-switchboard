/**
 * Opens a new about:blank tab titled "Home" and fills it with a full-screen,
 * borderless iframe pointing at /snowrider.html. Must be called from a click
 * or key press, or the browser blocks the new tab.
 */
export function openHomeTab(): Window | null {
  const tab = window.open("about:blank", "_blank");
  if (!tab) return null;

  const doc = tab.document;
  doc.title = "Home";
  doc.documentElement.style.cssText = "height:100%;margin:0;";
  doc.body.style.cssText = "height:100%;margin:0;overflow:hidden;";

  const frame = doc.createElement("iframe");
  frame.src = new URL("/snowrider.html", window.location.origin).href;
  frame.title = "Home";
  frame.allow = "fullscreen; autoplay; gamepad";
  frame.allowFullscreen = true;
  frame.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;border:0;margin:0;padding:0;display:block;";
  doc.body.appendChild(frame);
  return tab;
}
