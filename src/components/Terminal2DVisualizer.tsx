import React from 'react';
import { Anchor, Ship, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

interface Terminal2DVisualizerProps {
  scenario?: 'conventional' | 'intelligent';
  availableBerths?: number;
  incomingVessels?: number;
  avgUnloadHours?: number;
  compact?: boolean;
}

const BERTH_NAMES = ['Jetty B-01', 'Jetty B-02', 'Jetty B-03', 'Jetty B-04', 'Jetty B-05'];

const MOCK_SHIP_NAMES = [
  'MV Meghna Star',
  'MV Karnafuli',
  'MV Padma Express',
  'MV Surma Carrier',
  'MV Jamuna Trader',
  'MV Teesta Barges 04',
  'MV Buriganga Bulk',
  'MV Rupsha Voyager',
  'MV Shitalakshya Cargo',
];

export const Terminal2DVisualizer: React.FC<Terminal2DVisualizerProps> = ({
  scenario = 'intelligent',
  availableBerths = 4,
  incomingVessels = 6,
  avgUnloadHours = 6,
  compact = false,
}) => {
  const berthSlots = BERTH_NAMES.slice(0, 5);
  const activeBerthLimit = Math.min(Math.max(availableBerths, 1), 5);

  // Determine how many vessels are docked vs waiting in anchorage purely for conceptual display
  const dockedCount =
    scenario === 'intelligent'
      ? Math.min(incomingVessels, activeBerthLimit)
      : Math.min(incomingVessels, Math.max(activeBerthLimit - 1, 1));
  const waitingCount = Math.max(incomingVessels - dockedCount, 0);

  return (
    <div className="rounded-lg border border-dark-outline-variant bg-deep-ocean-navy text-industrial-white overflow-hidden">
      {/* Top Status Strip */}
      <div className="px-4 py-3 bg-dark-surface-container-lowest border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              scenario === 'intelligent' ? 'bg-turquoise-accent' : 'bg-warning'
            }`}
          />
          <span className="font-label text-label-sm uppercase tracking-wider text-industrial-white">
            Conceptual 2D Terminal Quay · {scenario === 'intelligent' ? 'Intelligent Scenario' : 'Conventional Queue'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-label-sm text-slate-grey">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-ocean-teal inline-block" /> Occupied
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-turquoise-accent inline-block" /> Open Berth
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-warning inline-block" /> Anchorage Wait
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-grey/40 inline-block" /> Offline
          </span>
        </div>
      </div>

      {/* 2D Terminal Canvas */}
      <div className={`p-4 sm:p-6 maritime-water-pattern ${compact ? 'space-y-4' : 'space-y-6'}`}>
        {/* Concrete Quay Apron + Gantry Cranes */}
        <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low/95 p-4">
          <div className="flex items-center justify-between text-label-sm text-slate-grey mb-3">
            <span className="uppercase tracking-wider">Terminal Apron &amp; Gantry Crane Line</span>
            <span className="font-mono text-turquoise-accent">
              Berths Active: {activeBerthLimit}/5 · Est. Cycle: {avgUnloadHours}h
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {berthSlots.map((berthName, index) => {
              const isBerthEnabled = index < activeBerthLimit;
              const isDocked = isBerthEnabled && index < dockedCount;
              const vesselName = MOCK_SHIP_NAMES[index];
              const isUnbalanced = scenario === 'conventional' && index === 1 && activeBerthLimit >= 2;

              return (
                <div
                  key={berthName}
                  className={`rounded border p-3 flex flex-col justify-between gap-3 transition-all ${
                    !isBerthEnabled
                      ? 'border-dark-outline-variant/60 bg-dark-surface-container-lowest/50 opacity-55'
                      : isDocked
                        ? 'border-ocean-teal bg-dark-surface-container'
                        : isUnbalanced
                          ? 'border-warning/60 bg-dark-surface-container-lowest'
                          : 'border-turquoise-accent/60 bg-dark-surface-container-lowest'
                  }`}
                >
                  {/* Berth Header + SVG Crane */}
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-industrial-white">{berthName}</span>
                    {!isBerthEnabled ? (
                      <span className="text-[11px] font-label text-slate-grey">Offline</span>
                    ) : isDocked ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-label text-turquoise-accent">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-label text-turquoise-accent">
                        <Anchor className="w-3 h-3" /> Open
                      </span>
                    )}
                  </div>

                  {/* Conceptual SVG Gantry + Vessel Hull */}
                  <div className="h-20 rounded-sm bg-deep-ocean-navy/80 border border-dark-outline-variant/70 flex flex-col items-center justify-center p-2 relative overflow-hidden">
                    {!isBerthEnabled ? (
                      <span className="text-[11px] text-slate-grey text-center">Maintenance / Reserved</span>
                    ) : isDocked ? (
                      <>
                        {/* Gantry Crane Bar */}
                        <div className="w-full flex items-center justify-between px-1 mb-1.5">
                          <div className="h-1 flex-1 bg-ocean-teal/60 rounded" />
                          <div className="w-2.5 h-2.5 rounded-full bg-turquoise-accent mx-1" />
                          <div className="h-1 flex-1 bg-ocean-teal/60 rounded" />
                        </div>
                        {/* Stylized SVG Vessel */}
                        <svg viewBox="0 0 120 34" className="w-full h-9" aria-hidden="true">
                          <path
                            d="M8 20 L20 29 H100 L114 17 H24 L8 20 Z"
                            fill="#103B56"
                            stroke="#2DD4BF"
                            strokeWidth="1.5"
                          />
                          <rect x="30" y="9" width="22" height="8" rx="1" fill="#0891B2" />
                          <rect x="56" y="7" width="22" height="10" rx="1" fill="#2DD4BF" />
                          <rect x="82" y="10" width="12" height="7" rx="1" fill="#F8FAFC" />
                        </svg>
                        <span className="text-[11px] font-medium text-industrial-white truncate w-full text-center mt-0.5">
                          {vesselName}
                        </span>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center gap-1">
                        {isUnbalanced ? (
                          <>
                            <AlertTriangle className="w-4 h-4 text-warning" />
                            <span className="text-[11px] text-warning">Idle Gap (Unassigned)</span>
                          </>
                        ) : (
                          <>
                            <Anchor className="w-4 h-4 text-turquoise-accent/80" />
                            <span className="text-[11px] text-slate-grey">Ready for Slot</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* River Channel & Outer Anchorage Waiting Area */}
        <div className="rounded-md border border-dark-outline-variant/80 bg-deep-ocean-navy/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-warning" />
              <span className="font-label text-label-sm uppercase tracking-wider text-slate-grey">
                Approach Channel &amp; Anchorage Queue ({waitingCount} Waiting)
              </span>
            </div>
            <span className="text-body-sm text-slate-grey">
              {scenario === 'intelligent'
                ? 'Staggered arrival windows minimize idle anchorage fuel burn'
                : 'First-come queue clustering increases outer channel wait'}
            </span>
          </div>

          {waitingCount === 0 ? (
            <div className="py-4 text-center rounded border border-dashed border-turquoise-accent/40 text-body-sm text-turquoise-accent">
              No vessels currently queued in outer anchorage under this preset.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {Array.from({ length: waitingCount }).map((_, idx) => {
                const shipName =
                  MOCK_SHIP_NAMES[(dockedCount + idx) % MOCK_SHIP_NAMES.length];
                const estWait =
                  scenario === 'intelligent'
                    ? `${(1.2 + idx * 0.8).toFixed(1)} hrs`
                    : `${(3.1 + idx * 1.4).toFixed(1)} hrs`;
                return (
                  <div
                    key={`${shipName}-${idx}`}
                    className="rounded border border-warning/40 bg-dark-surface-container-low px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Ship className="w-4 h-4 text-warning shrink-0" />
                      <div className="min-w-0">
                        <div className="text-body-sm font-medium text-industrial-white truncate">
                          {shipName}
                        </div>
                        <div className="text-[11px] text-slate-grey tabular-nums">
                          Est. Wait: {estWait}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-sm bg-warning/15 text-warning text-[11px] font-label shrink-0">
                      Queued
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
