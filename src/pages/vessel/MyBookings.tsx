import React, { useState } from 'react';
import { Eye, CheckCircle2, Clock } from 'lucide-react';
import { MOCK_BOOKING_REQUESTS, BookingRequestItem } from '../../mock-data/bookings';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { DemoBanner } from '../../components/DemoBanner';

const STATUS_STEPS = ['Requested', 'Confirmed', 'Waiting', 'Unloading', 'Completed'];

function getStepIndex(status: BookingRequestItem['status']): number {
  if (status === 'Approved') return 1;
  if (status === 'Pending Review') return 0;
  return 0;
}

export const MyBookings: React.FC = () => {
  const [selected, setSelected] = useState<BookingRequestItem | null>(null);
  const myBookings = MOCK_BOOKING_REQUESTS.filter(
    (b) => b.vesselOperator === 'Delta Maritime Lines'
  );

  return (
    <div className="space-y-6">
      <div>
        <span className="font-label text-label-sm uppercase text-light-primary">
          Appointment Status Tracking
        </span>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
          My Bookings
        </h1>
      </div>

      <DemoBanner />

      <div className="space-y-4">
        {myBookings.map((booking) => {
          const activeIdx = getStepIndex(booking.status);
          return (
            <div
              key={booking.id}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-light-primary">{booking.id}</span>
                    <StatusBadge label={booking.status} dot />
                  </div>
                  <h2 className="font-headline text-title-lg text-light-on-surface mt-1">
                    {booking.vesselName} → {booking.terminalName}
                  </h2>
                  <p className="text-body-sm text-light-on-surface-variant">
                    {booking.cargoType} ({booking.cargoQuantity}) · Recommended:{' '}
                    <strong>{booking.recommendedBerth}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="font-label text-[11px] uppercase text-light-outline block">
                      Est. Waiting Duration
                    </span>
                    <span className="font-headline text-title-md text-light-primary tabular-nums inline-flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {booking.estimatedWaitTime}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(booking)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Details</span>
                  </button>
                </div>
              </div>

              {/* Visual Status Tracker */}
              <div className="pt-3 border-t border-light-outline-variant">
                <div className="grid grid-cols-5 gap-2">
                  {STATUS_STEPS.map((step, idx) => {
                    const reached = idx <= activeIdx;
                    return (
                      <div key={step} className="flex flex-col gap-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            reached ? 'bg-ocean-teal' : 'bg-light-surface-container'
                          }`}
                        />
                        <span
                          className={`text-[11px] font-label flex items-center gap-1 ${
                            reached ? 'text-light-primary font-semibold' : 'text-light-outline'
                          }`}
                        >
                          {reached && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                          <span className="truncate">{step}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.vesselName} — Booking Details` : ''}
        subtitle={selected ? `${selected.id} · ${selected.terminalName}` : ''}
      >
        {selected && (
          <div className="space-y-4 text-body-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-light-outline">Status</span>
              <StatusBadge label={selected.status} dot />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] font-label uppercase text-light-outline block">
                  Requested Window
                </span>
                <span className="font-medium text-light-on-surface">
                  {selected.requestedDate} · {selected.requestedWindow}
                </span>
              </div>
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] font-label uppercase text-light-outline block">
                  Assigned Berth
                </span>
                <span className="font-medium text-light-primary">{selected.recommendedBerth}</span>
              </div>
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] font-label uppercase text-light-outline block">
                  Est. Waiting Time
                </span>
                <span className="font-medium text-light-on-surface">{selected.estimatedWaitTime}</span>
              </div>
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] font-label uppercase text-light-outline block">
                  Est. Unloading
                </span>
                <span className="font-medium text-light-on-surface">
                  {selected.estimatedUnloadDuration}
                </span>
              </div>
            </div>
            <p className="text-light-on-surface-variant bg-ocean-teal/5 border border-ocean-teal/30 rounded p-3">
              {selected.aiConfidenceNote}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
