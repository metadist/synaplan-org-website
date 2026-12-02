import type { ReactNode } from "react";

/** Small line drawings for the homepage scenes and the two doors. */

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex h-24 w-full items-center justify-center rounded-xl bg-[color:var(--color-brand-50)] text-[#002c92]">
      {children}
    </div>
  );
}

export function PassageArt() {
  return (
    <Frame>
      <svg viewBox="0 0 160 88" className="h-16 w-32" aria-hidden>
        <rect x="18" y="8" width="124" height="72" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="32" y="22" width="64" height="6" rx="3" fill="currentColor" opacity="0.28" />
        <rect x="30" y="36" width="100" height="14" rx="4" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.5" />
        <rect x="32" y="58" width="78" height="6" rx="3" fill="currentColor" opacity="0.28" />
      </svg>
    </Frame>
  );
}

export function DraftArt() {
  return (
    <Frame>
      <svg viewBox="0 0 160 88" className="h-16 w-32" aria-hidden>
        <rect x="28" y="10" width="78" height="68" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M40 28h54M40 40h46M40 52h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        <circle cx="118" cy="58" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M112 58h12M118 52v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </Frame>
  );
}

export function PlacesArt() {
  return (
    <Frame>
      <svg viewBox="0 0 160 88" className="h-16 w-32" aria-hidden>
        <rect x="8" y="16" width="58" height="56" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 32h42l-21 16L16 32z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <rect x="94" y="16" width="58" height="56" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="106" y="30" width="14" height="14" rx="2" fill="currentColor" opacity="0.2" stroke="currentColor" />
        <rect x="126" y="30" width="14" height="14" rx="2" fill="currentColor" opacity="0.2" stroke="currentColor" />
        <rect x="106" y="50" width="34" height="8" rx="2" fill="currentColor" opacity="0.35" />
        <path d="M66 44h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M86 38l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Frame>
  );
}

export function DeskArt() {
  return (
    <svg viewBox="0 0 48 48" className="size-10" aria-hidden>
      <rect x="8" y="16" width="32" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M14 34v6M34 34v6M18 22h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChecklistArt() {
  return (
    <svg viewBox="0 0 48 48" className="size-10" aria-hidden>
      <rect x="10" y="6" width="28" height="36" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 18l3 3 6-7M16 30l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
