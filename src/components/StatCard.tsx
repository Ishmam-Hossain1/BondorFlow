import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  subtext?: string;
  icon: LucideIcon;
  accent?: 'default' | 'teal' | 'warning' | 'success';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'default',
}) => {
  const valueColor =
    accent === 'teal'
      ? 'text-light-primary'
      : accent === 'warning'
        ? 'text-warning'
        : accent === 'success'
          ? 'text-success'
          : 'text-light-on-surface';

  return (
    <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col justify-between gap-3 hover:border-ocean-teal/60 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-sm uppercase text-light-outline">
          {label}
        </span>
        <div className="w-8 h-8 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
          <Icon className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>
      <div>
        <div className={`font-headline text-headline-md tabular-nums ${valueColor}`}>
          {value}
        </div>
        {subtext && (
          <p className="text-body-sm text-light-on-surface-variant mt-0.5">{subtext}</p>
        )}
      </div>
    </div>
  );
};
