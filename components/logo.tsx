type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-bold tracking-tight text-teal-900 ${className}`}
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#2DD4BF] shadow-[0_4px_14px_rgba(45,212,191,0.45)] ring-2 ring-pink-200"
        aria-hidden
      >
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6 text-white drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 12h14v18H10V12z"
            fill="currentColor"
            opacity="0.95"
          />
          <path
            d="M12 14h10v2H12v-2zm0 4h10v1.5H12V18zm0 3h7v1.5h-7V21z"
            fill="#FBCFE8"
          />
          <path
            d="M26 8l6 22-4 2-5-20 3-4z"
            fill="#E9D5FF"
            stroke="white"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="10" r="2" fill="#F9A8D4" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="text-lg sm:text-xl">Geoelementos</span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-violet-600/90">
            SpA · Chile
          </span>
        </span>
      )}
    </span>
  );
}
