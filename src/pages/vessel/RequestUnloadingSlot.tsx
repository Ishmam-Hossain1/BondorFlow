import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Sparkles, CheckCircle2, CalendarPlus, ArrowRight } from 'lucide-react';
import { MOCK_TERMINALS } from '../../mock-data/terminals';
import { MOCK_VESSELS } from '../../mock-data/vessels';
import { DemoBanner } from '../../components/DemoBanner';
import { StatusBadge } from '../../components/StatusBadge';

export const RequestUnloadingSlot: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTerminal = searchParams.get('terminal') || MOCK_TERMINALS[0].id;

  const [terminalId, setTerminalId] = useState(initialTerminal);
  const [vesselId, setVesselId] = useState(MOCK_VESSELS[0].id);
  const [cargoInfo, setCargoInfo] = useState('Containerized FMCG · 320 TEU');
  const [preferredDate, setPreferredDate] = useState('2026-12-06');
  const [preferredTime, setPreferredTime] = useState('08:30');
  const [submitted, setSubmitted] = useState(false);

  const selectedTerminal =
    MOCK_TERMINALS.find((t) => t.id === terminalId) || MOCK_TERMINALS[0];
  const selectedVessel = MOCK_VESSELS.find((v) => v.id === vesselId) || MOCK_VESSELS[0];

  // Predefined illustrative AI outputs mapped directly to mock terminal selection
  const illustrativeEstimate = {
    unloadDuration: `${selectedVessel.estimatedUnloadHours.toFixed(1)} hrs`,
    waitingTime: `${selectedTerminal.estimatedWaitHours.toFixed(1)} hrs`,
    suggestedWindow: `${preferredDate} · ${preferredTime} – 15:00 BST (Jetty B-02)`,
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-label text-label-sm uppercase text-light-primary">
          Arrival-Slot Booking Mockup
        </span>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
          Request Unloading Slot
        </h1>
      </div>

      <DemoBanner message="Illustrative AI Predictions & Booking Mockup: Displayed durations, waiting times, and confirmation states are predefined static demonstrations—no ML model or real booking logic runs." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Request Form */}
        <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6">
          {submitted ? (
            <div className="space-y-5 py-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-success/15 text-success font-label text-label-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>DEMONSTRATION CONFIRMATION STATE</span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Appointment Request Preview Submitted
              </h2>
              <p className="text-body-md text-light-on-surface-variant">
                Your illustrative slot request for <strong>{selectedVessel.name}</strong> at{' '}
                <strong>{selectedTerminal.name}</strong> has been staged in this UI demonstration.
                No actual terminal booking was created.
              </p>

              <div className="rounded bg-light-surface-container-low p-4 space-y-2 text-body-sm border border-light-outline-variant">
                <div className="flex justify-between">
                  <span className="text-light-outline">Mock Reference ID:</span>
                  <span className="font-mono font-semibold text-light-primary">REQ-DEMO-409</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-outline">Cargo:</span>
                  <span className="font-medium text-light-on-surface">{cargoInfo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-outline">Suggested Window:</span>
                  <span className="font-medium text-light-on-surface">
                    {illustrativeEstimate.suggestedWindow}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/vessel/bookings"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-sm hover:bg-maritime-blue"
                >
                  <span>View My Bookings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2.5 rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface"
                >
                  Reset Form Mockup
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Appointment Details
              </h2>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  Select Terminal
                </label>
                <select
                  value={terminalId}
                  onChange={(e) => setTerminalId(e.target.value)}
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
                >
                  {MOCK_TERMINALS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.location})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  Select Registered Vessel
                </label>
                <select
                  value={vesselId}
                  onChange={(e) => {
                    const nextV = MOCK_VESSELS.find((v) => v.id === e.target.value);
                    setVesselId(e.target.value);
                    if (nextV) setCargoInfo(`${nextV.cargoType} · ${nextV.cargoQuantity}`);
                  }}
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
                >
                  {MOCK_VESSELS.slice(0, 5).map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.registrationNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  Cargo Information
                </label>
                <input
                  type="text"
                  required
                  value={cargoInfo}
                  onChange={(e) => setCargoInfo(e.target.value)}
                  className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Preferred Arrival Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                    Preferred Arrival Time (BST)
                  </label>
                  <input
                    type="time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-lg transition-colors"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>Submit Appointment Request (Demo)</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Illustrative AI-Assisted Estimation Panel */}
        <div className="lg:col-span-5 rounded-lg border border-ocean-teal/60 bg-deep-ocean-navy text-industrial-white p-6 space-y-5">
          <div className="flex items-start justify-between gap-2 border-b border-dark-outline-variant pb-4">
            <div>
              <div className="flex items-center gap-2 text-turquoise-accent font-label text-label-sm uppercase">
                <Sparkles className="w-4 h-4" />
                <span>AI-Assisted Estimation Panel</span>
              </div>
              <h2 className="font-headline text-title-lg text-industrial-white mt-1">
                Pre-Booking Operational Forecast
              </h2>
            </div>
            <StatusBadge label="Illustrative Prediction" tone="turquoise" />
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded border border-dark-outline-variant bg-dark-surface-container-low">
              <span className="font-label text-label-sm text-slate-grey uppercase block">
                Est. Unloading Duration (Illustrative)
              </span>
              <span className="font-headline text-headline-md text-turquoise-accent tabular-nums mt-1 block">
                {illustrativeEstimate.unloadDuration}
              </span>
            </div>

            <div className="p-4 rounded border border-dark-outline-variant bg-dark-surface-container-low">
              <span className="font-label text-label-sm text-slate-grey uppercase block">
                Est. Waiting Time (Illustrative)
              </span>
              <span className="font-headline text-headline-md text-industrial-white tabular-nums mt-1 block">
                {illustrativeEstimate.waitingTime}
              </span>
            </div>

            <div className="p-4 rounded border border-ocean-teal/50 bg-dark-surface-container-low">
              <span className="font-label text-label-sm text-turquoise-accent uppercase block">
                Suggested Appointment Window
              </span>
              <span className="font-headline text-title-md text-industrial-white mt-1 block">
                {illustrativeEstimate.suggestedWindow}
              </span>
            </div>
          </div>

          <p className="text-[12px] text-slate-grey leading-relaxed">
            Disclosure: These figures are hardcoded illustrative predictions demonstrating how
            BondorFlow&apos;s future ML duration-estimation and scheduling engine will advise vessel
            operators before submitting slot requests.
          </p>
        </div>
      </div>
    </div>
  );
};
