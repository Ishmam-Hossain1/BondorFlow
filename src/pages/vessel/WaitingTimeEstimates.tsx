import React, { useState } from 'react';
import { Clock, Anchor, Ship, CheckCircle2, Info } from 'lucide-react';
import { DemoBanner } from '../../components/DemoBanner';
import { StatusBadge } from '../../components/StatusBadge';

interface TimelineMilestone {
  vessel: string;
  terminal: string;
  berth: string;
  expectedArrival: string;
  waitDuration: string;
  unloadStart: string;
  unloadDuration: string;
  unloadCompletion: string;
}

const MOCK_TIMELINES: TimelineMilestone[] = [
  {
    vessel: 'MV Padma Express',
    terminal: 'Chattogram Riverine Jetty A',
    berth: 'Jetty B-02',
    expectedArrival: '05 Dec · 07:05 BST',
    waitDuration: '1.4 hrs (Modeled Channel Wait)',
    unloadStart: '05 Dec · 08:30 BST',
    unloadDuration: '6.5 hrs (Est. Unloading)',
    unloadCompletion: '05 Dec · 15:00 BST',
  },
  {
    vessel: 'MV Jamuna Trader',
    terminal: 'Chattogram Riverine Jetty A',
    berth: 'Jetty B-03',
    expectedArrival: '05 Dec · 13:15 BST',
    waitDuration: '0.3 hrs (Modeled Channel Wait)',
    unloadStart: '05 Dec · 13:30 BST',
    unloadDuration: '5.0 hrs (Est. Unloading)',
    unloadCompletion: '05 Dec · 18:30 BST',
  },
  {
    vessel: 'MV Rupsha Voyager',
    terminal: 'Mongla Delta Bulk Berth',
    berth: 'Berth M-01',
    expectedArrival: '06 Dec · 09:00 BST',
    waitDuration: '0.9 hrs (Modeled Channel Wait)',
    unloadStart: '06 Dec · 09:55 BST',
    unloadDuration: '6.2 hrs (Est. Unloading)',
    unloadCompletion: '06 Dec · 16:05 BST',
  },
];

export const WaitingTimeEstimates: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = MOCK_TIMELINES[selectedIdx];

  return (
    <div className="space-y-6">
      <div>
        <span className="font-label text-label-sm uppercase text-light-primary">
          Arrival-to-Completion Forecast (Illustrative)
        </span>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
          Waiting-Time Estimates
        </h1>
      </div>

      <DemoBanner message="Fixed Demonstration Data: This visual timeline uses hardcoded example schedules to illustrate how BondorFlow's future prediction and scheduling engine will present arrival-to-completion estimates." />

      {/* Vessel Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {MOCK_TIMELINES.map((item, idx) => (
          <button
            key={item.vessel}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`px-4 py-2 rounded border font-label text-label-sm transition-colors ${
              selectedIdx === idx
                ? 'bg-deep-ocean-navy text-turquoise-accent border-deep-ocean-navy'
                : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-ocean-teal'
            }`}
          >
            {item.vessel}
          </button>
        ))}
      </div>

      {/* Main Visual Timeline Card */}
      <div className="rounded-lg border border-dark-outline-variant bg-deep-ocean-navy text-industrial-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div>
            <span className="font-label text-label-sm uppercase text-turquoise-accent">
              {current.terminal} · {current.berth}
            </span>
            <h2 className="font-headline text-headline-md text-industrial-white mt-0.5">
              {current.vessel} — Operational Timeline
            </h2>
          </div>
          <StatusBadge label="Illustrative Forecast" tone="turquoise" />
        </div>

        {/* 4-Stage Visual Progression */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {/* Stage 1 */}
          <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-label-sm text-turquoise-accent">STAGE 01</span>
              <Ship className="w-4 h-4 text-turquoise-accent" />
            </div>
            <h3 className="font-headline text-title-md text-industrial-white">Expected Arrival</h3>
            <p className="font-mono text-body-sm text-turquoise-accent">{current.expectedArrival}</p>
            <p className="text-[12px] text-slate-grey">Vessel checks in at outer river buoy.</p>
          </div>

          {/* Stage 2 */}
          <div className="rounded-md border border-warning/50 bg-dark-surface-container-low p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-label-sm text-warning">STAGE 02</span>
              <Clock className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-headline text-title-md text-industrial-white">
              Est. Waiting Period
            </h3>
            <p className="font-mono text-body-sm text-warning">{current.waitDuration}</p>
            <p className="text-[12px] text-slate-grey">
              Derived from illustrative queue &amp; berth turnover.
            </p>
          </div>

          {/* Stage 3 */}
          <div className="rounded-md border border-ocean-teal/60 bg-dark-surface-container-low p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-label-sm text-turquoise-accent">STAGE 03</span>
              <Anchor className="w-4 h-4 text-turquoise-accent" />
            </div>
            <h3 className="font-headline text-title-md text-industrial-white">
              Est. Unloading Start
            </h3>
            <p className="font-mono text-body-sm text-turquoise-accent">{current.unloadStart}</p>
            <p className="text-[12px] text-slate-grey">Berth mooring &amp; crane mobilization.</p>
          </div>

          {/* Stage 4 */}
          <div className="rounded-md border border-success/50 bg-dark-surface-container-low p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-label-sm text-success">STAGE 04</span>
              <CheckCircle2 className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-headline text-title-md text-industrial-white">
              Est. Completion
            </h3>
            <p className="font-mono text-body-sm text-success">{current.unloadCompletion}</p>
            <p className="text-[12px] text-slate-grey">{current.unloadDuration}</p>
          </div>
        </div>

        <div className="rounded border border-dark-outline-variant bg-dark-surface-container-lowest p-4 flex items-start gap-3 text-body-sm text-slate-grey">
          <Info className="w-4 h-4 text-turquoise-accent shrink-0 mt-0.5" />
          <p>
            In the functional release phase, BondorFlow&apos;s prediction engine will compute these
            milestones dynamically using terminal berth schedules, crane productivity rates, and
            vessel cargo manifests.
          </p>
        </div>
      </div>
    </div>
  );
};
