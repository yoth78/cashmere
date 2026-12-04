import React from 'react';

export function SparkleGlint({
  className = 'w-3.5 h-3.5',
  tone = 'bronze',
  animate = false,
}: {
  className?: string;
  tone?: 'bronze' | 'blush' | 'emerald';
  animate?: boolean;
}) {
  const fill =
    tone === 'blush' ? '#E8CCB6' : tone === 'emerald' ? '#123F3C' : '#8A5A3C';

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${className} ${animate ? 'animate-glint' : ''}`}
    >
      <path
        d="M12 1.5C12.35 7.4 16.6 11.65 22.5 12C16.6 12.35 12.35 16.6 12 22.5C11.65 16.6 7.4 12.35 1.5 12C7.4 11.65 11.65 7.4 12 1.5Z"
        fill={fill}
      />
    </svg>
  );
}

export function EditorialDivider({
  dark = false,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  const lineColor = dark ? 'bg-emerald-border/70' : 'bg-cashmere-sand/70';
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px flex-1 ${lineColor}`} />
      <SparkleGlint tone={dark ? 'blush' : 'bronze'} className="w-3 h-3 shrink-0" />
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
}

export function SectionEyebrow({
  label,
  dark = false,
  centered = false,
}: {
  label: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] ${
        dark ? 'text-cashmere-blush' : 'text-cashmere-bronze'
      } ${centered ? 'justify-center' : ''}`}
    >
      <SparkleGlint tone={dark ? 'blush' : 'bronze'} className="w-2.5 h-2.5" animate />
      <span>{label}</span>
    </div>
  );
}
