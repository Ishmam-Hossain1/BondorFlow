import React from 'react';
import { Info } from 'lucide-react';

interface DemoBannerProps {
  message?: string;
  variant?: 'light' | 'dark';
}

export const DemoBanner: React.FC<DemoBannerProps> = ({
  message = 'Frontend-Only UI Prototype — All vessel telemetry, AI estimates, schedules, and cost figures shown are hardcoded illustrative mock data.',
  variant = 'light',
}) => {
  const styles =
    variant === 'dark'
      ? 'border-ocean-teal/40 bg-dark-surface-container-low text-slate-grey'
      : 'border-ocean-teal/30 bg-ocean-teal/5 text-light-on-surface-variant';

  return (
    <div
      className={`rounded-md border px-4 py-2.5 flex items-center gap-3 text-body-sm ${styles}`}
    >
      <Info className="w-4 h-4 text-ocean-teal shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};
