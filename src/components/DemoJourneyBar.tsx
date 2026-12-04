import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, ChevronRight, X } from 'lucide-react';

const JOURNEY_STEPS = [
  { label: 'Landing Page', path: '/' },
  { label: 'Role Selection', path: '/roles' },
  { label: 'Vessel Dashboard', path: '/vessel' },
  { label: 'Vessel & Cargo', path: '/vessel/vessels' },
  { label: 'Find Terminals', path: '/vessel/terminals' },
  { label: 'Request Slot & AI Est.', path: '/vessel/request-slot' },
  { label: 'My Bookings', path: '/vessel/bookings' },
  { label: 'Terminal Dashboard', path: '/terminal' },
  { label: 'Booking Requests', path: '/terminal/bookings' },
  { label: 'Digital Queue', path: '/terminal/queue' },
  { label: 'Intelligent Scheduling', path: '/terminal/scheduling' },
  { label: '2D Simulator', path: '/terminal/simulator' },
  { label: 'Waiting-Cost Ledger', path: '/terminal/cost-ledger' },
  { label: 'Analytics', path: '/terminal/analytics' },
];

export const DemoJourneyBar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {open ? (
        <div className="w-80 sm:w-96 rounded-lg border border-ocean-teal/60 bg-deep-ocean-navy text-industrial-white shadow-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-dark-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-turquoise-accent" />
              <span className="font-headline text-label-lg text-industrial-white">
                Judge Guided Demo Tour
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close guided demo tour"
              className="text-slate-grey hover:text-turquoise-accent"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 max-h-80 overflow-y-auto grid grid-cols-1 gap-1">
            {JOURNEY_STEPS.map((step, idx) => {
              const active = location.pathname === step.path;
              return (
                <Link
                  key={step.path}
                  to={step.path}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded text-body-sm flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-maritime-blue text-turquoise-accent font-semibold border border-ocean-teal/50'
                      : 'text-slate-grey hover:bg-dark-surface-container-low hover:text-industrial-white'
                  }`}
                >
                  <span>
                    <span className="font-mono text-label-sm text-turquoise-accent mr-2">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {step.label}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </Link>
              );
            })}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-turquoise-accent/70 bg-deep-ocean-navy text-industrial-white shadow-lg hover:bg-maritime-blue transition-colors"
        >
          <Compass className="w-4 h-4 text-turquoise-accent" />
          <span className="font-label text-label-sm">Demo Tour</span>
        </button>
      )}
    </div>
  );
};
