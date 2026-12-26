/* Picks just what the library and its pop-up need from a prompt (runs at build time). */
import { asset } from "./site";
import { dims } from "./images";
import { render } from "./prompt-template";

export const quickView = p => ({
  slug: p.slug, title: p.title, category: p.category, price: p.price, summary: p.summary,
  tools: p.tools, output: p.output, cover: p.cover, keywords: p.keywords || [],
  images: (p.images || []).map(img => ({ ...img, src: asset(img.src), ...dims(img.src) })),
  uploads: (p.inputs || []).map(i => ({ label: i.label, src: asset(i.src), download: i.download || null })),
  customizable: (p.fields || []).length > 0,
  text: render(p.prompt, p.fields || [], {}),
});
