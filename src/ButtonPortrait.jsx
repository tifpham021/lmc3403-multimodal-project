export default function ButtonPortrait({ channel, selected = false }) {
  return (
    <span className="button-portrait" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" stroke="#181818" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {channel === 'maya' ? <>
          <path d="M13 36V24C13 10 21 5 32 5s19 5 19 19v22H13Z" fill="#825447" />
          <path d="M9 62v-7c0-8 9-13 23-13s23 5 23 13v7" fill="#9db584" />
          <path d="M26 40v8c3 5 9 5 12 0v-8" fill="#ffdab0" />
          <path d="M18 25c8 0 13-4 16-10 2 6 7 9 12 10v9c0 10-6 16-14 16s-14-6-14-16Z" fill="#ffebc5" />
          <path d="M26 31v2m12-2v2m-11 7c3 3 7 3 10 0" />
          <path d="M18 25c8 0 13-4 16-10 2 6 7 9 12 10" />
        </> : <>
          <path d="M32 14V8" /><circle cx="32" cy="6" r="3" fill="#c8afe0" />
          <path d="M9 62v-7c0-8 9-13 23-13s23 5 23 13v7" fill="#b39acb" />
          <path d="M25 41h14v9H25Z" fill="#c8afe0" />
          <rect x="8" y="26" width="7" height="13" rx="3" fill="#b39acb" />
          <rect x="49" y="26" width="7" height="13" rx="3" fill="#b39acb" />
          <rect x="14" y="15" width="36" height="32" rx="10" fill="#e9dcf6" />
          <path d="M25 28v3m14-3v3m-12 8c3 3 7 3 10 0" />
        </>}
      </svg>
      {selected && <span className="button-portrait__check">✓</span>}
    </span>
  );
}
