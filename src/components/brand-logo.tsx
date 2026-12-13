type BrandLogoProps = { className?: string };

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className || ""}`} role="img" aria-label="Anadolu Lojistik">
      <svg aria-hidden="true" viewBox="0 0 52 52" className="size-12 shrink-0" fill="none">
        <path d="M26 2.5 48 15v22L26 49.5 4 37V15L26 2.5Z" fill="#0b1f3a" stroke="#c4a35a" strokeWidth="2" />
        <path d="M16.5 37 26 15l9.5 22" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 29h8" stroke="#c4a35a" strokeWidth="3" strokeLinecap="round" />
        <path d="M26 21v3" stroke="#c4a35a" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 2" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-[0.04em] text-white">ANADOLU</span>
        <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-amber">LOJİSTİK</span>
      </span>
    </span>
  );
}
