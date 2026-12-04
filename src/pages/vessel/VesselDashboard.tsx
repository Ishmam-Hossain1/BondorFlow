import React from 'react';
import { Link } from 'react-router-dom';
import {
  Ship,
  CalendarCheck,
  Clock,
  Wallet,
  Activity,
  ClipboardList,
  ArrowRight,
} from 'lucide-react';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';
import { MOCK_VESSELS } from '../../mock-data/vessels';
import { MOCK_BOOKING_REQUESTS } from '../../mock-data/bookings';

export const VesselDashboard: React.FC = () => {
  const fleetVessels = MOCK_VESSELS.filter((v) => v.operatorName === 'Delta Maritime Lines');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Delta Maritime Lines · Fleet Workspace
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Vessel Operator Overview
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/vessel/terminals"
            className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
          >
            Find Terminals
          </Link>
          <Link
            to="/vessel/request-slot"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-sm transition-colors"
          >
            <span>Request Unloading Slot</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <DemoBanner />

      {/* 6 Required Static Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          label="Registered Vessels"
          value="03 Vessels"
          subtext="MV Padma Express, Jamuna Trader, Rupsha"
          icon={Ship}
        />
        <StatCard
          label="Upcoming Appointments"
          value="02 Slots"
          subtext="Chattogram Jetty A & Mongla Bulk"
          icon={CalendarCheck}
          accent="success"
        />
        <StatCard
          label="Pending Booking Requests"
          value="02 Pending"
          subtext="Awaiting terminal operator confirmation"
          icon={ClipboardList}
          accent="teal"
        />
        <StatCard
          label="Est. Waiting Times"
          value="1.4 hrs avg"
          subtext="Illustrative modeled anchorage wait"
          icon={Clock}
          accent="teal"
        />
        <StatCard
          label="Active Operations"
          value="01 Inbound"
          subtext="MV Padma Express approaching Jetty B-02"
          icon={Activity}
        />
        <StatCard
          label="Est. Waiting Costs"
          value="BDT 3.2L"
          subtext="Illustrative fleet exposure (demo)"
          icon={Wallet}
          accent="warning"
        />
      </div>

      {/* Vessel Status Overview Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Fleet Status Overview (Mockup)
          </h2>
          <Link
            to="/vessel/vessels"
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Manage Fleet &amp; Cargo →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fleetVessels.map((v) => (
            <div
              key={v.id}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] text-light-outline">
                    {v.registrationNumber}
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-surface">{v.name}</h3>
                </div>
                <StatusBadge label={v.status} dot />
              </div>
              <div className="text-body-sm text-light-on-surface-variant space-y-1">
                <div>
                  <span className="text-light-outline">Cargo:</span> {v.cargoType} (
                  {v.cargoQuantity})
                </div>
                <div>
                  <span className="text-light-outline">Terminal:</span> {v.assignedTerminal}
                </div>
                <div>
                  <span className="text-light-outline">Arrival:</span> {v.expectedArrival}
                </div>
              </div>
              <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between text-label-sm">
                <span className="text-light-outline">Est. Wait</span>
                <span className="font-mono text-light-primary">
                  {v.estimatedWaitHours.toFixed(1)} hrs
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Booking Activities */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Recent Booking Activities
          </h2>
          <Link
            to="/vessel/bookings"
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            View All Bookings →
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
                  Terminal
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Requested Window
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Illustrative Wait
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {MOCK_BOOKING_REQUESTS.slice(0, 3).map((b) => (
                <tr key={b.id} className="hover:bg-light-surface-container-low/60">
                  <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                    {b.vesselName}
                    <div className="text-[11px] text-light-outline">{b.cargoQuantity}</div>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {b.terminalName}
                    <div className="text-[11px] text-light-primary">{b.recommendedBerth}</div>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {b.requestedDate} · {b.requestedWindow}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-primary font-medium">
                    {b.estimatedWaitTime}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge label={b.status} dot />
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
