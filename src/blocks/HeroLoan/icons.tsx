import React from 'react'

/* Small inline SVG icon set used by the Loan Hero (stroke = currentColor). */

type P = React.SVGProps<SVGSVGElement>
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={3.2} {...stroke} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const CheckThin = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.6} {...stroke} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.6} {...stroke} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowLeft = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.6} {...stroke} {...p}>
    <path d="m15 18-6-6 6-6" />
  </svg>
)

export const Bolt = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.3} {...stroke} {...p}>
    <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
  </svg>
)

export const Info = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.4} {...stroke} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4M12 16h.01" />
  </svg>
)

export const Lock = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.2} {...stroke} {...p}>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
)

export const Shield = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.2} {...stroke} {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

export const ChevronDown = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.4} {...stroke} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export const Star = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="m12 2 3 6.5 7 .6-5.3 4.6 1.6 6.9L12 17.8 5.1 20.6l1.6-6.9L1.4 9.1l7-.6z" />
  </svg>
)

export const SegTick = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={3.5} {...stroke} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const Logo = (p: P) => (
  <svg viewBox="0 0 40 40" fill="none" aria-hidden {...p}>
    <path d="M20 3 L36 11.5 L20 20 L4 11.5 Z" fill="#DDA71D" />
    <path d="M4 19.5 L20 28 L36 19.5" stroke="#DDA71D" strokeWidth={3.4} strokeLinejoin="round" opacity={0.72} />
    <path d="M4 27.5 L20 36 L36 27.5" stroke="#DDA71D" strokeWidth={3.4} strokeLinejoin="round" opacity={0.42} />
  </svg>
)
