import React, { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  CalendarClock,
  ShieldAlert,
} from 'lucide-react';
import {
  CONVENTIONAL_SCHEDULE,
  OPTIMIZED_SCHEDULE,
  MOCK_ADAPTIVE_RESCHEDULING,
} from '../../mock-data/schedules';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';

const BERTHS = ['Jetty B-01', 'Jetty B-02', 'Jetty B-03', 'Jetty B-04'];
const HOURS = [6, 8, 10, 12, 14, 16, 18, 20, 22];

function formatHour(h: number): string {
  const whole = Math.floor(h);
  const mins = Math.round((h - whole) * 60);
  return `${String(whole).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export const IntelligentScheduling: React.FC = () => {
  const [mode, setMode] = useState<'conventional' | 'optimized'>('conventional');
  const [adaptiveApproved, setAdaptiveApproved] = useState(false);

  const activeScenario =
    mode === 'optimized' ? OPTIMIZED_SCHEDULE : CONVENTIONAL_SCHEDULE;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Gantt Timeline &amp; Decision Support
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Intelligent Scheduling &amp; Adaptive Rescheduling
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setMode(mode === 'conventional' ? 'optimized' : 'conventional')
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-lg transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {mode === 'conventional'
                ? 'Optimize Schedule (Demo)'
                : 'View Conventional Baseline'}
            </span>
          </button>
        </div>
      </div>

      <DemoBanner message="Illustrative Schedule Recommendations Only: Switching modes toggles between two predefined static mock schedules. No optimization algorithm is executed, and all recommendations are subject to terminal operator approval." />

      {/* Scenario KPI Comparison Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4">
          <span className="font-label text-label-sm uppercase text-light-outline block">
            Active Scenario
          </span>
          <span className="font-headline text-title-md text-light-on-surface mt-1 block">
            {mode === 'optimized' ? 'Proposed Optimized' : 'Conventional Queue'}
          </span>
        </div>
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4">
          <span className="font-label text-label-sm uppercase text-light-outline block">
            Modeled Avg. Wait
          </span>
          <span
            className={`font-headline text-headline-md tabular-nums mt-1 block ${
              mode === 'optimized' ? 'text-light-primary' : 'text-warning'
            }`}
          >
            {activeScenario.avgWaitHours}
          </span>
        </div>
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4">
          <span className="font-label text-label-sm uppercase text-light-outline block">
            Conflict Indicators
          </span>
          <span
            className={`font-headline text-headline-md tabular-nums mt-1 block ${
              activeScenario.conflictsCount > 0 ? 'text-light-error' : 'text-success'
            }`}
          >
            {activeScenario.conflictsCount} Conflicts
          </span>
        </div>
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4">
          <span className="font-label text-label-sm uppercase text-light-outline block">
            Berth Utilization
          </span>
          <span className="font-headline text-headline-md text-light-primary tabular-nums mt-1 block">
            {activeScenario.berthUtilization}
          </span>
        </div>
      </div>

      {/* Gantt-Style Timeline */}
      <div className="rounded-lg border border-dark-outline-variant bg-deep-ocean-navy text-industrial-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-outline-variant pb-3">
          <div>
            <div className="flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-turquoise-accent" />
              <h2 className="font-headline text-title-lg text-industrial-white">
                {activeScenario.label}
              </h2>
            </div>
            <p className="text-body-sm text-slate-grey mt-0.5">
              {activeScenario.summaryNote}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-sm bg-dark-surface-container-low border border-dark-outline-variant font-label text-label-sm text-turquoise-accent">
            Subject to Operator Approval
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[720px] space-y-3">
            {/* Hour Header */}
            <div className="grid grid-cols-12 gap-3 text-[11px] font-mono text-slate-grey">
              <div className="col-span-2">BERTH</div>
              <div className="col-span-10 flex justify-between px-1">
                {HOURS.map((h) => (
                  <span key={h}>{formatHour(h)}</span>
                ))}
              </div>
            </div>

            {/* Berth Rows */}
            {BERTHS.map((berth) => {
              const slots = activeScenario.slots.filter((s) => s.berth === berth);
              return (
                <div key={berth} className="grid grid-cols-12 items-center gap-3">
                  <div className="col-span-2 font-label text-label-sm text-industrial-white">
                    {berth}
                  </div>
                  <div className="col-span-10 h-14 rounded bg-dark-surface-container-lowest border border-dark-outline-variant relative overflow-hidden">
                    {slots.map((slot) => {
                      const leftPct = Math.max(((slot.startHour - 6) / 16) * 100, 0);
                      const widthPct = Math.min(
                        (slot.durationHours / 16) * 100,
                        100 - leftPct
                      );
                      const bgClass =
                        slot.colorVariant === 'warning'
                          ? 'bg-warning/90 text-deep-ocean-navy border border-warning'
                          : slot.colorVariant === 'turquoise'
                            ? 'bg-turquoise-accent text-deep-ocean-navy'
                            : slot.colorVariant === 'maritime'
                              ? 'bg-maritime-blue text-industrial-white border border-ocean-teal/60'
                              : 'bg-light-primary text-industrial-white';

                      return (
                        <div
                          key={slot.id}
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          className={`absolute top-1.5 bottom-1.5 rounded-sm px-2.5 flex flex-col justify-center overflow-hidden ${bgClass}`}
                        >
                          <div className="flex items-center justify-between gap-1 text-[11px] font-bold truncate">
                            <span className="truncate">{slot.vesselName}</span>
                            {slot.status === 'Conflict Warning' && (
                              <AlertTriangle className="w-3 h-3 shrink-0" />
                            )}
                          </div>
                          <div className="text-[10px] opacity-90 truncate tabular-nums">
                            {formatHour(slot.startHour)}–
                            {formatHour(slot.startHour + slot.durationHours)} ({slot.durationHours}h
                            unload · wait {slot.waitHours}h)
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Suggested Appointment Adjustments Table */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        <div className="px-5 py-3.5 border-b border-light-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Slot Allocation &amp; Conflict Breakdown ({mode === 'optimized' ? 'Optimized' : 'Conventional'})
          </h2>
          <span className="font-label text-label-sm text-light-outline">
            Illustrative Mock Parameters
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Vessel
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Berth
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Window (BST)
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Est. Unloading
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Est. Wait
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Indicator
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {activeScenario.slots.map((slot) => (
                <tr key={slot.id}>
                  <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                    {slot.vesselName}
                    <div className="text-[11px] text-light-outline">{slot.cargoSummary}</div>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {slot.berth}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface-variant">
                    {formatHour(slot.startHour)} – {formatHour(slot.startHour + slot.durationHours)}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                    {slot.durationHours} hrs
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                    {slot.waitHours} hrs
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge label={slot.status} dot />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adaptive Rescheduling Demonstration */}
      <div className="rounded-lg border border-warning/50 bg-light-surface-container-lowest p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md bg-warning/15 text-warning flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Adaptive Rescheduling Demonstration
                </h2>
                <StatusBadge label={adaptiveApproved ? 'Operator Approved (Demo)' : 'Pending Operator Review'} />
              </div>
              <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                Simulates how BondorFlow surfaces revised berth adjustments when an operational delay occurs.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAdaptiveApproved(!adaptiveApproved)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded font-label text-label-sm transition-colors ${
              adaptiveApproved
                ? 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface'
                : 'bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue'
            }`}
          >
            {adaptiveApproved ? (
              <>
                <ShieldAlert className="w-4 h-4" />
                <span>Reset Delay Proposal</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Revised Schedule (Mock)</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-body-sm">
          <div className="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant">
            <span className="font-label text-[11px] uppercase text-light-outline block mb-1">
              Fictional Delay Trigger
            </span>
            <p className="font-medium text-light-on-surface">
              {MOCK_ADAPTIVE_RESCHEDULING.triggerEvent}
            </p>
            <p className="text-warning font-medium mt-1">
              {MOCK_ADAPTIVE_RESCHEDULING.affectedVessel} · {MOCK_ADAPTIVE_RESCHEDULING.delayReported}
            </p>
          </div>
          <div className="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant">
            <span className="font-label text-[11px] uppercase text-light-outline block mb-1">
              Original Baseline Slot
            </span>
            <p className="font-medium text-light-on-surface">
              {MOCK_ADAPTIVE_RESCHEDULING.originalSlot}
            </p>
          </div>
          <div className="p-3.5 rounded bg-ocean-teal/5 border border-ocean-teal/40">
            <span className="font-label text-[11px] uppercase text-light-primary block mb-1">
              Proposed Revised Adjustment (Illustrative)
            </span>
            <p className="font-medium text-light-on-surface">
              {MOCK_ADAPTIVE_RESCHEDULING.proposedRevisedSlot}
            </p>
            <p className="text-[12px] text-light-primary mt-1">
              {MOCK_ADAPTIVE_RESCHEDULING.cascadePrevented}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
