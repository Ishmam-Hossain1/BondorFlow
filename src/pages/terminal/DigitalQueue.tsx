import React, { useState } from 'react';
import { ListOrdered, Table2, LayoutGrid } from 'lucide-react';
import { MOCK_VESSELS, VesselStatus } from '../../mock-data/vessels';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';
import { Terminal2DVisualizer } from '../../components/Terminal2DVisualizer';

const QUEUE_GROUPS: VesselStatus[] = [
  'Requested',
  'Confirmed',
  'Waiting',
  'Unloading',
  'Completed',
];

export const DigitalQueue: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<'All' | VesselStatus>('All');
  const [viewMode, setViewMode] = useState<'both' | 'table' | 'visual'>('both');

  const filteredVessels =
    selectedStage === 'All'
      ? MOCK_VESSELS
      : MOCK_VESSELS.filter((v) => v.status === selectedStage);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Queue Visibility &amp; Coordination
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Digital Vessel Queue
          </h1>
        </div>

        {/* View Toggle */}
        <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-1">
          <button
            type="button"
            onClick={() => setViewMode('both')}
            className={`px-3 py-1.5 rounded font-label text-label-sm flex items-center gap-1.5 ${
              viewMode === 'both'
                ? 'bg-deep-ocean-navy text-turquoise-accent'
                : 'text-light-on-surface-variant'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Combined</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded font-label text-label-sm flex items-center gap-1.5 ${
              viewMode === 'table'
                ? 'bg-deep-ocean-navy text-turquoise-accent'
                : 'text-light-on-surface-variant'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>Table</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('visual')}
            className={`px-3 py-1.5 rounded font-label text-label-sm flex items-center gap-1.5 ${
              viewMode === 'visual'
                ? 'bg-deep-ocean-navy text-turquoise-accent'
                : 'text-light-on-surface-variant'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>2D View</span>
          </button>
        </div>
      </div>

      <DemoBanner />

      {/* Stage Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <button
          type="button"
          onClick={() => setSelectedStage('All')}
          className={`p-3 rounded-md border text-left transition-colors ${
            selectedStage === 'All'
              ? 'border-ocean-teal bg-deep-ocean-navy text-industrial-white'
              : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal'
          }`}
        >
          <span className="font-label text-label-sm uppercase opacity-80 block">All Stages</span>
          <span className="font-headline text-headline-md tabular-nums mt-0.5 block">
            {MOCK_VESSELS.length}
          </span>
        </button>

        {QUEUE_GROUPS.map((stage) => {
          const count = MOCK_VESSELS.filter((v) => v.status === stage).length;
          const active = selectedStage === stage;
          return (
            <button
              key={stage}
              type="button"
              onClick={() => setSelectedStage(stage)}
              className={`p-3 rounded-md border text-left transition-colors ${
                active
                  ? 'border-ocean-teal bg-deep-ocean-navy text-industrial-white'
                  : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal'
              }`}
            >
              <span className="font-label text-label-sm uppercase opacity-80 block">{stage}</span>
              <span className="font-headline text-headline-md tabular-nums mt-0.5 block">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Conceptual Terminal Visualization */}
      {(viewMode === 'both' || viewMode === 'visual') && (
        <Terminal2DVisualizer
          scenario="intelligent"
          availableBerths={4}
          incomingVessels={6}
          avgUnloadHours={6}
          compact
        />
      )}

      {/* Grouped Queue Table */}
      {(viewMode === 'both' || viewMode === 'table') && (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
          <div className="px-5 py-3.5 border-b border-light-outline-variant flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Queue Register ({selectedStage})
            </h2>
            <span className="font-label text-label-sm text-light-outline">
              Illustrative Static Queue Snapshot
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
                    Cargo Information
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Terminal / Berth
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Est. Wait Duration
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Est. Unload
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Stage
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredVessels.map((v) => (
                  <tr key={v.id} className="hover:bg-light-surface-container-low/60">
                    <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                      {v.name}
                      <div className="text-[11px] text-light-outline">{v.registrationNumber}</div>
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {v.cargoType} · {v.cargoQuantity}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      <div>{v.assignedTerminal}</div>
                      <div className="text-[11px] text-light-primary">{v.assignedBerth}</div>
                    </td>
                    <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                      {v.estimatedWaitHours.toFixed(1)} hrs
                    </td>
                    <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface-variant">
                      {v.estimatedUnloadHours.toFixed(1)} hrs
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={v.status} dot />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
