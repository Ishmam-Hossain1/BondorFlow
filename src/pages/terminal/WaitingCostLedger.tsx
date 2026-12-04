import React from 'react';
import { Wallet, Clock, AlertCircle, TrendingDown } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  MOCK_WAITING_COST_LEDGER,
  WAITING_COST_TREND_DATA,
} from '../../mock-data/analytics';
import { StatCard } from '../../components/StatCard';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';

export const WaitingCostLedger: React.FC = () => {
  const totalWaitHours = MOCK_WAITING_COST_LEDGER.reduce(
    (sum, item) => sum + item.waitingDurationHours,
    0
  );
  const totalCostBdt = MOCK_WAITING_COST_LEDGER.reduce(
    (sum, item) => sum + item.totalEstimatedCostBdt,
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <span className="font-label text-label-sm uppercase text-light-primary">
          Operational Cost Visibility
        </span>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
          Waiting-Cost Ledger
        </h1>
      </div>

      <DemoBanner message="Illustrative Financial Visibility Only: Hourly waiting rates and totals are static mock estimates for demonstration purposes. No payment processing, invoicing, or financial settlement is implemented." />

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Est. Waiting Cost"
          value={`BDT ${(totalCostBdt / 100000).toFixed(2)}L`}
          subtext="Across 6 tracked mock vessels"
          icon={Wallet}
          accent="warning"
        />
        <StatCard
          label="Cumulative Wait Hours"
          value={`${totalWaitHours.toFixed(1)} hrs`}
          subtext="Illustrative anchorage & queue time"
          icon={Clock}
          accent="teal"
        />
        <StatCard
          label="Avg. Hourly Rate (Mock)"
          value="BDT 75,000"
          subtext="Illustrative demurrage + fuel baseline"
          icon={AlertCircle}
        />
        <StatCard
          label="Modeled Cost Exposure"
          value="Visibility Ledger"
          subtext="No live billing or payment engine"
          icon={TrendingDown}
          accent="success"
        />
      </div>

      {/* Cost Trend Chart */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Illustrative Daily Waiting Cost Comparison (BDT Lakhs)
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Static mock trend comparing conventional queue vs. BondorFlow modeled schedule
            </p>
          </div>
          <span className="font-label text-label-sm text-light-outline">
            STATIC CHART · DEMO DATA
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WAITING_COST_TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#334155' }} />
              <YAxis tick={{ fontSize: 12, fill: '#334155' }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="conventionalCost"
                name="Conventional Baseline (BDT L)"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.18}
              />
              <Area
                type="monotone"
                dataKey="modeledCost"
                name="Modeled Schedule (BDT L)"
                stroke="#0891B2"
                fill="#2DD4BF"
                fillOpacity={0.28}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Vessel Waiting-Cost Breakdown (Mock Data)
          </h2>
          <span className="font-label text-label-sm text-light-outline">
            Currency: BDT (Illustrative)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Vessel Name
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Arrival Time
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Waiting Duration
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Illustrative Hourly Cost
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Est. Total Waiting Cost
                </th>
                <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                  Operational Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {MOCK_WAITING_COST_LEDGER.map((row) => (
                <tr key={row.id} className="hover:bg-light-surface-container-low/60">
                  <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                    {row.vesselName}
                    <div className="text-[11px] text-light-outline">{row.berth}</div>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                    {row.arrivalTime}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface">
                    {row.waitingDurationHours.toFixed(1)} hrs
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums text-light-on-surface-variant">
                    BDT {row.hourlyWaitingCostBdt.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-body-sm tabular-nums font-semibold text-light-on-surface">
                    BDT {row.totalEstimatedCostBdt.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge label={row.operationalStatus} dot />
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
