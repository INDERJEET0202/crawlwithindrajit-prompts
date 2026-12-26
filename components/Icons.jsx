export function InstagramIcon() {
  return (
    <svg className="ig-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  );
}

export function YouTubeIcon() {
  return (
    <svg className="yt-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8Z" />
      <path d="M9.8 15.1V8.9l5.4 3.1Z" fill="#fff" />
    </svg>
  );
}

/* Line icons for the prompt actions. `filled` is used for the active state. */
const Line = ({ children, filled }) => (
  <svg className="act-icon" viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
export const HeartIcon = p => <Line {...p}><path d="M12 20s-7.5-4.6-9.2-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.2 11C19.500 15.400 12 20 12 20Z" /></Line>;
export const BookmarkIcon = p => <Line {...p}><path d="M6 4h12v16l-6-4.500L6 20Z" /></Line>;
export const ShareIcon = p => <Line {...p}><path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v7h14v-7" /></Line>;
export const SearchIcon = p => <Line {...p}><circle cx="11" cy="11" r="6.500" /><path d="m16 16 4.500 4.500" /></Line>;
