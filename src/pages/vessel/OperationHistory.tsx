import React from 'react';
import { MOCK_OPERATION_HISTORY } from '../../mock-data/vessels';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';

export const OperationHistory: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <span className="font-label text-label-sm uppercase text-light-primary">
          Completed Turnarounds (Mock Archive)
        </span>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
          Operation History
        </h1>
      </div>

      <DemoBanner />

      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Operation ID
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Vessel Name
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Terminal
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Cargo
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Date
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Wait Time
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Unload Duration
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Est. Cost
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Outcome
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {MOCK_OPERATION_HISTORY.map((item) => (
                <tr key={item.id} className="hover:bg-light-surface-container-low/60">
                  <td className="px-4 py-3 font-mono text-body-sm text-light-primary">{item.id}</td>
                  <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                    {item.vesselName}
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {item.terminal}
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {item.cargo}
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {item.date}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                    {item.waitTime}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                    {item.unloadDuration}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface-variant">
                    {item.estCost}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge label={item.outcome} dot />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
