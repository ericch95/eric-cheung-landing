export function HeroSignalTrace({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0,60 L80,60 L110,20 L140,90 L170,55 L220,55 L250,15 L280,100 L310,60 L360,60 L400,40 L430,75 L460,60 L520,60 L560,25 L600,95 L640,60 L700,60 L740,45 L780,70 L820,60 L900,60 L940,30 L980,85 L1020,60 L1200,60"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeOpacity="0.14"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function ProjectMark({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "h-4 w-4 shrink-0"}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2,12 L8,12 L11,4 L14,20 L17,12 L22,12"
        fill="none"
        stroke="var(--muted)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
