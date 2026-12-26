"use client";
import { useFavorites } from "@/lib/favorites";
import { copyAndOpen, copyText, showToast } from "@/lib/clipboard";
import { HeartIcon, BookmarkIcon, ShareIcon } from "./Icons";

/** Like · Save · Share */
export function Reactions({ slug, title }) {
  const [liked, toggleLike] = useFavorites("liked");
  const [saved, toggleSave] = useFavorites("saved");
  const isLiked = liked.includes(slug), isSaved = saved.includes(slug);

  const share = async () => {
    const url = `${location.origin}/prompts/${slug}/`;
    if (navigator.share) { try { await navigator.share({ title, url }); } catch {} }
    else { await copyText(url); showToast("Link copied"); }
  };

  return (
    <div className="reactions">
      <button type="button" className={`react like${isLiked ? " on" : ""}`} aria-pressed={isLiked} onClick={() => toggleLike(slug)}>
        <HeartIcon filled={isLiked} />{isLiked ? "Liked" : "Like"}
      </button>
      <button type="button" className={`react save${isSaved ? " on" : ""}`} aria-pressed={isSaved}
        onClick={() => { toggleSave(slug); showToast(isSaved ? "Removed from saved" : "Saved on this device"); }}>
        <BookmarkIcon filled={isSaved} />{isSaved ? "Saved" : "Save"}
      </button>
      <button type="button" className="react" onClick={share}><ShareIcon />Share</button>
    </div>
  );
}

const AI_TOOLS = [
  { name: "ChatGPT", url: "https://chatgpt.com/" },
  { name: "Gemini", url: "https://gemini.google.com/app" },
];

/** Copies the prompt and opens the AI tool. The prompt is pasted by the visitor (not sent in the link),
    so they can attach their photos before running it. */
export function AiButtons({ text, needsPhotos }) {
  return (
    <div className="ai-row">
      {AI_TOOLS.map(t => (
        <button key={t.name} type="button" className="btn btn-ghost" onClick={() => { copyAndOpen(text, t.url); showToast(`Prompt copied. Paste it in ${t.name}`); }}>
          Copy &amp; open {t.name}
        </button>
      ))}
      <p className="ai-hint">{needsPhotos ? "Then add your photos, paste the prompt and send." : "Then paste the prompt and send."}</p>
    </div>
  );
}
