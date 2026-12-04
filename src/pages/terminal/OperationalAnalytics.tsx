import React, { useState } from 'react';
import { Calendar, Download, CheckCircle2 } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  DAILY_ARRIVALS_CHART_DATA,
  BERTH_UTILIZATION_CHART_DATA,
  CONVENTIONAL_VS_OPTIMIZED_CHART_DATA,
} from '../../mock-data/analytics';
import { DemoBanner } from '../../components/DemoBanner';
import { Modal } from '../../components/Modal';

export const OperationalAnalytics: React.FC = () => {
  const [dateRange, setDateRange] = useState('Last 7 Days (Demo)');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Performance &amp; Throughput Reporting
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Operational Analytics Dashboard
          </h1>
        </div>

        {/* Mock Date Filter & Export Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest">
            <Calendar className="w-4 h-4 text-light-primary" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              aria-label="Select date range mockup"
              className="bg-transparent text-body-sm font-medium text-light-on-surface focus:outline-none"
            >
              <option value="Last 7 Days (Demo)">Last 7 Days (Demo)</option>
              <option value="Last 30 Days (Demo)">Last 30 Days (Demo)</option>
              <option value="Q4 Cycle (Demo)">Q4 Cycle (Demo)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Report (Mock)</span>
          </button>
        </div>
      </div>

      <DemoBanner message="Static Operational Analytics: All charts display hardcoded illustrative figures for demonstration purposes. Date filters and export actions simulate UI controls only." />

      {/* Top Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Arrivals & Completed Operations */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-3">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Daily Vessel Arrivals vs. Completed Unloadings
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              {dateRange} · Illustrative throughput volume
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_ARRIVALS_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="arrivals" name="Daily Arrivals" fill="#103B56" radius={[4, 4, 0, 0]} />
                <Bar
                  dataKey="completed"
                  name="Completed Unloadings"
                  fill="#2DD4BF"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Vessel Waiting Time Trend */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-3">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Average Vessel Waiting Time (Hours)
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              {dateRange} · Illustrative anchorage duration
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DAILY_ARRIVALS_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avgWait"
                  name="Avg. Waiting Time (hrs)"
                  stroke="#0891B2"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#2DD4BF' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Berth Utilization & Est. Unloading Duration */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-3">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Berth Utilization (%) &amp; Est. Unloading Duration (hrs)
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Per-berth illustrative capacity distribution
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BERTH_UTILIZATION_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="berth" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="utilization"
                  name="Berth Utilization (%)"
                  fill="#0891B2"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="unloadHours"
                  name="Avg. Est. Unloading (hrs)"
                  fill="#103B56"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conventional vs Optimized Results */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-3">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Conventional vs. Modeled Optimized Scenario
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Illustrative comparison of wait time, idle hours, and waiting-cost index
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CONVENTIONAL_VS_OPTIMIZED_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="metric" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 12, fill: '#334155' }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="conventional"
                  name="Conventional Baseline"
                  fill="#94A3B8"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="optimized"
                  name="Modeled Optimized"
                  fill="#2DD4BF"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Export Mock Modal */}
      <Modal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        title="Report Export Preview (Mockup)"
        subtitle="Frontend-only UI demonstration"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-success font-headline text-title-md">
            <CheckCircle2 className="w-5 h-5" />
            <span>Mock Operational Summary Prepared</span>
          </div>
          <p className="text-body-sm text-light-on-surface-variant">
            In the functional release phase, this control will generate downloadable CSV/PDF
            reports for <strong>{dateRange}</strong> covering vessel waiting times, berth
            utilization, and estimated waiting costs.
          </p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setExportModalOpen(false)}
              className="px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-sm"
            >
              Close Preview
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
