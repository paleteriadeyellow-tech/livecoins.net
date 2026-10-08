type LogoProps = {
  className?: string;
  compact?: boolean;
};

/** Moneda dorada con el punto rojo de "en vivo". */
export function CoinMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lc-coin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="0.5" stopColor="#ffc940" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#lc-coin)" />
      <circle cx="16" cy="16" r="10.2" fill="none" stroke="#2a1a00" strokeOpacity="0.28" strokeWidth="1.6" />
      <path d="M13 10.5v11h7" fill="none" stroke="#2a1a00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26.5" cy="5.5" r="4" fill="#fe2c55" stroke="#070a14" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ className = '', compact = false }: LogoProps) {
  return (
    <span className={`logo ${className}`}>
      <CoinMark size={compact ? 26 : 30} />
      <span>Livecoins</span>
    </span>
  );
}
