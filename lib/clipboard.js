/* Browser-only helpers: copy to clipboard (with fallback) and the small toast message. */

function fallbackCopy(text) {
  const ta = Object.assign(document.createElement("textarea"), { value: text });
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  // inside an open pop-up the rest of the page can't take focus, so copy from within it
  const before = document.activeElement;
  (document.querySelector("dialog[open]") || document.body).append(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  const ok = document.execCommand("copy");
  ta.remove();
  before?.focus?.({ preventScroll: true });
  return ok;
}

/** Copy the prompt, then open an AI tool in a new tab. Copying is done first and without waiting,
    because browsers only allow both actions as a direct result of the click. */
export function copyAndOpen(text, url) {
  if (!fallbackCopy(text)) navigator.clipboard?.writeText(text).catch(() => {});
  window.open(url, "_blank", "noopener");
}

export async function copyText(text) {
  try {
    if (!navigator.clipboard) throw 0;
    // don't hang if the browser stalls on clipboard permission
    await Promise.race([navigator.clipboard.writeText(text), new Promise((_, rej) => setTimeout(rej, 800))]);
  } catch {
    fallbackCopy(text);
  }
}

/** Shows the toast at the bottom of the screen (rendered by <Toaster/> in the layout). */
export const showToast = message => window.dispatchEvent(new CustomEvent("toast", { detail: message }));
