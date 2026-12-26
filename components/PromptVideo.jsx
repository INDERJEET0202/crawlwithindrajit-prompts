/** The finished AI video, hosted on this site. Loads only when the visitor presses play. */
export default function PromptVideo({ src, poster, title }) {
  return (
    <div className="phone phone-video">
      <video controls playsInline preload="none" poster={poster} aria-label={title}>
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
