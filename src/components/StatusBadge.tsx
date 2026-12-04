import React from 'react';

type BadgeTone =
  | 'turquoise'
  | 'teal'
  | 'navy'
  | 'warning'
  | 'success'
  | 'danger'
  | 'neutral';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  turquoise: 'bg-turquoise-accent/15 text-turquoise-accent border-turquoise-accent/40',
  teal: 'bg-ocean-teal/15 text-ocean-teal border-ocean-teal/40',
  navy: 'bg-maritime-blue text-industrial-white border-dark-outline-variant',
  warning: 'bg-warning/15 text-warning border-warning/40',
  success: 'bg-success/15 text-success border-success/40',
  danger: 'bg-light-error/15 text-light-error border-light-error/30',
  neutral: 'bg-light-surface-container text-light-on-surface-variant border-light-outline-variant',
};

export function inferStatusTone(status: string): BadgeTone {
  const s = status.toLowerCase();
  if (
    s.includes('available') ||
    s.includes('approved') ||
    s.includes('confirmed') ||
    s.includes('completed') ||
    s.includes('optimized') ||
    s.includes('operational') ||
    s.includes('on time')
  ) {
    return 'success';
  }
  if (s.includes('unloading') || s.includes('scheduled') || s.includes('illustrative')) {
    return 'turquoise';
  }
  if (
    s.includes('waiting') ||
    s.includes('pending') ||
    s.includes('anchor') ||
    s.includes('congestion') ||
    s.includes('warning') ||
    s.includes('conflict') ||
    s.includes('rescheduled')
  ) {
    return 'warning';
  }
  if (s.includes('rejected') || s.includes('maintenance')) {
    return 'danger';
  }
  if (s.includes('occupied') || s.includes('requested')) {
    return 'teal';
  }
  return 'neutral';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone,
  dot = false,
  className = '',
}) => {
  const resolvedTone = tone ?? inferStatusTone(label);
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border font-label text-label-sm whitespace-nowrap ${TONE_MAP[resolvedTone]} ${className}`}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full bg-current shrink-0"
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
    </span>
  );
};
