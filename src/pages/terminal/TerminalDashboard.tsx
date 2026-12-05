import React from 'react';
import { Link } from 'react-router-dom';
import {
  Ship,
  Navigation,
  Anchor,
  Layers,
  Clock,
  Wallet,
  Gauge,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';
import { MOCK_BERTHS } from '../../mock-data/terminals';
import { MOCK_VESSELS } from '../../mock-data/vessels';
import { BERTH_UTILIZATION_CHART_DATA } from '../../mock-data/analytics';
import { OPTIMIZED_SCHEDULE } from '../../mock-data/schedules';

export const TerminalDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Chattogram Riverine Jetty A · Sector A
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Terminal Operator Overview
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/terminal/scheduling"
            className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
          >
            Open Gantt Scheduler
          </Link>
          <Link
            to="/terminal/simulator"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-sm transition-colors"
          >
            <span>2D Terminal Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <DemoBanner />

      {/* 8 Static Demonstration Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Registered Vessels"
          value="14 Active"
          subtext="Across 4 partner shipping lines"
          icon={Ship}
        />
        <StatCard
          label="Incoming Vessels"
          value="05 Scheduled"
          subtext="Expected next 24h window"
          icon={Navigation}
          accent="teal"
        />
        <StatCard
          label="Available Berths"
          value="02 Open"
          subtext="Jetty B-02 & Jetty B-05 ready"
          icon={Anchor}
          accent="success"
        />
        <StatCard
          label="Occupied Berths"
          value="03 Busy"
          subtext="Plus 1 berth in maintenance"
          icon={Layers}
        />
        <StatCard
          label="Avg. Waiting Time"
          value="2.1 hrs"
          subtext="Illustrative channel average"
          icon={Clock}
          accent="teal"
        />
        <StatCard
          label="Est. Waiting Costs"
          value="BDT 4.8L"
          subtext="Modeled today (non-empirical)"
          icon={Wallet}
          accent="warning"
        />
        <StatCard
          label="Terminal Utilization"
          value="78%"
          subtext="Active quay & crane capacity"
          icon={Gauge}
          accent="success"
        />
        <StatCard
          label="Completed Unloadings"
          value="24 Ops"
          subtext="This 7-day demonstration cycle"
          icon={CheckCircle2}
        />
      </div>

      {/* Middle Row: Scheduling Timeline Preview & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scheduling Timeline Preview */}
        <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Berth Scheduling Timeline (Illustrative)
              </h2>
              <p className="text-body-sm text-light-on-surface-variant">
                06:00 — 22:00 BST · Modeled berth allocation
              </p>
            </div>
            <Link
              to="/terminal/scheduling"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Full Scheduler →
            </Link>
          </div>

          <div className="space-y-3">
            {['Jetty B-01', 'Jetty B-02', 'Jetty B-03', 'Jetty B-04', 'Jetty B-05'].map((berth) => {
              const slots = OPTIMIZED_SCHEDULE.slots.filter((s) => s.berth === berth);
              return (
                <div key={berth} className="grid grid-cols-12 items-center gap-3">
                  <span className="col-span-3 sm:col-span-2 font-label text-label-sm text-light-on-surface-variant">
                    {berth}
                  </span>
                  <div className="col-span-9 sm:col-span-10 h-9 rounded bg-light-surface-container-low border border-light-outline-variant relative overflow-hidden">
                    {slots.map((slot) => {
                      const leftPct = ((slot.startHour - 6) / 16) * 100;
                      const widthPct = (slot.durationHours / 16) * 100;
                      return (
                        <div
                          key={slot.id}
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          className={`absolute top-1 bottom-1 rounded-sm px-2 flex items-center text-[11px] font-medium truncate ${
                            slot.colorVariant === 'turquoise'
                              ? 'bg-turquoise-accent text-deep-ocean-navy'
                              : 'bg-maritime-blue text-industrial-white'
                          }`}
                          title={`${slot.vesselName} (${slot.durationHours}h)`}
                        >
                          {slot.vesselName}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operational Performance Chart */}
        <div className="lg:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col justify-between">
          <div className="mb-3">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Berth Utilization (%)
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Static demo metrics by jetty berth
            </p>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BERTH_UTILIZATION_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="berth" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip />
                <Bar dataKey="utilization" name="Utilization %" fill="#0891B2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Berth Status Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Live Berth Status Cards (Mockup)
          </h2>
          <Link
            to="/terminal/berths"
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Manage Berths →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_BERTHS.map((berth) => (
            <div
              key={berth.id}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-title-md text-light-on-surface">
                  {berth.code}
                </span>
                <StatusBadge label={berth.status} dot />
              </div>
              <div className="text-body-sm text-light-on-surface-variant space-y-1">
                <div>
                  <span className="text-light-outline">Cargo:</span> {berth.supportedCargo}
                </div>
                <div>
                  <span className="text-light-outline">Capacity:</span> {berth.capacityDwt}
                </div>
                <div>
                  <span className="text-light-outline">Assignment:</span>{' '}
                  {berth.currentVessel || 'Ready for allocation'}
                </div>
              </div>
              <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between text-label-sm text-light-outline">
                <span>Next Window</span>
                <span className="font-mono text-light-primary">{berth.nextSlot}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Vessel Activity Table */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Recent Vessel Activity
          </h2>
          <Link
            to="/terminal/queue"
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            View Digital Queue →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Vessel
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Cargo
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Assigned Berth
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Est. Wait
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Est. Cost
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {MOCK_VESSELS.slice(0, 5).map((v) => (
                <tr key={v.id} className="hover:bg-light-surface-container-low/60">
                  <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                    {v.name}
                    <div className="text-[11px] text-light-outline">{v.operatorName}</div>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {v.cargoType} ({v.cargoQuantity})
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {v.assignedBerth}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                    {v.estimatedWaitHours.toFixed(1)} hrs
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface-variant">
                    {v.estimatedWaitingCostBdt}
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
    </div>
  );
};
