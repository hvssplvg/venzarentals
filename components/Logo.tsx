// Simple gold mark used until the real logo file is added.
// To use the client logo, save it as public/logo.png and replace
// the svg below with: <img src="/logo.png" alt="" width={44} height={44} />

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden
      className="logo-mark"
    >
      <defs>
        <linearGradient id="venz-gold" x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f6dc8c" />
          <stop offset="0.55" stopColor="#d4a63a" />
          <stop offset="1" stopColor="#9a6f17" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22.5" stroke="url(#venz-gold)" strokeWidth="1.5" />
      <path
        d="M9 27.5c2.5-1 5-4.6 8.4-6.2 3.2-1.5 9.6-1.7 13.2.2 2.6 1.4 4.3 3.4 8.4 4.3"
        stroke="url(#venz-gold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 31h4.2m6.6 0h10.4m6.6 0H40"
        stroke="url(#venz-gold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="31" r="2.6" stroke="url(#venz-gold)" strokeWidth="1.6" />
      <circle cx="32.5" cy="31" r="2.6" stroke="url(#venz-gold)" strokeWidth="1.6" />
    </svg>
  );
}
