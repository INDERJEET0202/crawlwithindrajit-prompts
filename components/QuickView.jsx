"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Toaster from "./Toaster";
import { Reactions, AiButtons } from "./PromptActions";
import { copyText, showToast } from "@/lib/clipboard";
import { promptPath } from "@/lib/site";

/** Pop-up version of a prompt: see the results, copy it and go, without leaving the library. */
export default function QuickView({ item: p, onClose }) {
  const ref = useRef(null);
  const [shot, setShot] = useState(0);
  const [copied, setCopied] = useState(false);
  const img = p.images[shot];

  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    document.documentElement.classList.add("qv-lock");
    return () => document.documentElement.classList.remove("qv-lock");
  }, []);

  const copy = async () => {
    await copyText(p.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
    showToast("Prompt copied");
  };

  return (
    <dialog ref={ref} className="qv" aria-labelledby="qv-title"
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => e.target === ref.current && onClose()}>
      <div className="qv-panel">
        <button type="button" className="qv-close" aria-label="Close" onClick={onClose}>×</button>

        <div className="qv-media">
          <div className="qv-stage" style={{ "--shot": `url("${img.src}")` }}>
            <img key={img.src} src={img.src} alt={img.alt || img.caption} width={img.w} height={img.h} />
          </div>
          {p.images.length > 1 && (
            <div className="qv-thumbs">
              {p.images.map((x, i) => (
                <button key={x.src} type="button" className={i === shot ? "on" : ""} aria-label={x.caption} aria-pressed={i === shot} onClick={() => setShot(i)}>
                  <img src={x.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="qv-info">
          <p className="kicker">{p.category} · {p.price || "Free"}</p>
          <h2 id="qv-title">{p.title}</h2>
          <p className="qv-sum">{p.summary}</p>
          <Reactions slug={p.slug} title={p.title} />

          {p.uploads.length > 0 && (
            <p className="qv-need"><strong>Photos to upload:</strong> {p.uploads.map(u => u.label).join(" + ")}
              {p.uploads.filter(u => u.download).map(u => <a key={u.src} href={u.src} download={u.download}>⬇ {u.label}</a>)}
            </p>
          )}

          <pre className="prompt qv-prompt" tabIndex={0} aria-label="Prompt text">{p.text}</pre>

          <div className="qv-actions">
            <button type="button" className="btn btn-primary" onClick={copy}>{copied ? "Copied ✓" : "Copy prompt"}</button>
            <AiButtons text={p.text} needsPhotos={p.uploads.length > 0} />
          </div>
          <Link className="qv-more" href={promptPath(p)}>{p.customizable ? "Customize it and see the full guide →" : "See the full guide →"}</Link>
        </div>
      </div>
      <Toaster />
    </dialog>
  );
}
