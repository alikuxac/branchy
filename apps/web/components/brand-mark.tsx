import type { SVGProps } from "react";

export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M6 17V7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M6 15C6 10 18 14 18 7" stroke="var(--primary-text)" strokeWidth="1.75" strokeLinecap="round" strokeDasharray="2.5 3" />
      <circle cx="6" cy="5" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="6" cy="19" r="2" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="18" cy="5" r="2" stroke="var(--primary-text)" strokeWidth="1.75" />
    </svg>
  );
}
