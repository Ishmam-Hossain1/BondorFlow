import React, { useState } from 'react';
import { Eye, Check, X, RotateCcw, Sparkles } from 'lucide-react';
import {
  MOCK_BOOKING_REQUESTS,
  BookingRequestItem,
  BookingRequestStatus,
} from '../../mock-data/bookings';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { DemoBanner } from '../../components/DemoBanner';

export const BookingRequests: React.FC = () => {
  const [requests, setRequests] = useState<BookingRequestItem[]>(MOCK_BOOKING_REQUESTS);
  const [selectedRequest, setSelectedRequest] = useState<BookingRequestItem | null>(null);
  const [statusFilter, setStatusFilter] = useState<'All' | BookingRequestStatus>('All');

  const updateStatus = (id: string, nextStatus: BookingRequestStatus) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: nextStatus } : req))
    );
    if (selectedRequest?.id === id) {
      setSelectedRequest((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  const resetDemo = () => {
    setRequests(MOCK_BOOKING_REQUESTS);
    setSelectedRequest(null);
  };

  const filtered =
    statusFilter === 'All' ? requests : requests.filter((r) => r.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Arrival-Slot Coordination
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Booking Requests
          </h1>
        </div>

        <button
          type="button"
          onClick={resetDemo}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo States</span>
        </button>
      </div>

      <DemoBanner message="Predefined Demonstration States: Approve and Reject buttons toggle mock UI status only — no real booking transaction or database write occurs." />

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(['All', 'Pending Review', 'Approved', 'Rejected'] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`px-3.5 py-1.5 rounded-sm font-label text-label-sm border transition-colors ${
              statusFilter === status
                ? 'bg-deep-ocean-navy text-turquoise-accent border-deep-ocean-navy'
                : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-ocean-teal'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="font-headline text-title-md text-light-on-surface">
              No requests match the selected filter
            </p>
            <p className="text-body-sm text-light-on-surface-variant">
              Select &ldquo;All&rdquo; or reset demonstration states to view mock unloading requests.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Vessel Name
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Vessel Operator
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Cargo &amp; Qty
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Expected Arrival
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Requested Date
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Est. Unloading
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Status
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filtered.map((req) => (
                  <tr key={req.id} className="hover:bg-light-surface-container-low/60">
                    <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                      {req.vesselName}
                      <div className="font-mono text-[11px] text-light-outline">{req.id}</div>
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {req.vesselOperator}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      <div>{req.cargoType}</div>
                      <div className="text-[11px] text-light-outline">{req.cargoQuantity}</div>
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {req.expectedArrival}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      <div>{req.requestedDate}</div>
                      <div className="text-[11px] text-light-outline">{req.requestedWindow}</div>
                    </td>
                    <td className="px-4 py-3 text-body-sm tabular-nums text-light-primary font-medium">
                      {req.estimatedUnloadDuration}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={req.status} dot />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(req)}
                          title="View Details"
                          className="p-1.5 rounded border border-light-outline-variant hover:border-ocean-teal text-light-on-surface transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(req.id, 'Approved')}
                          title="Approve (Demo State)"
                          className="p-1.5 rounded border border-success/40 bg-success/10 text-success hover:bg-success hover:text-industrial-white transition-colors"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(req.id, 'Rejected')}
                          title="Reject (Demo State)"
                          className="p-1.5 rounded border border-light-error/40 bg-light-error/10 text-light-error hover:bg-light-error hover:text-industrial-white transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Request Details Modal */}
      <Modal
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        title={selectedRequest ? `${selectedRequest.vesselName} — Request Details` : ''}
        subtitle={selectedRequest ? `Request ID: ${selectedRequest.id} · ${selectedRequest.terminalName}` : ''}
      >
        {selectedRequest && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-outline uppercase">
                Current Demonstration Status
              </span>
              <StatusBadge label={selectedRequest.status} dot />
            </div>

            <div className="grid grid-cols-2 gap-3 text-body-sm">
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] uppercase font-label text-light-outline block">
                  Operator
                </span>
                <span className="font-medium text-light-on-surface">
                  {selectedRequest.vesselOperator}
                </span>
              </div>
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] uppercase font-label text-light-outline block">
                  Cargo &amp; Quantity
                </span>
                <span className="font-medium text-light-on-surface">
                  {selectedRequest.cargoType} ({selectedRequest.cargoQuantity})
                </span>
              </div>
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] uppercase font-label text-light-outline block">
                  Expected Arrival
                </span>
                <span className="font-medium text-light-on-surface">
                  {selectedRequest.expectedArrival}
                </span>
              </div>
              <div className="p-3 rounded bg-light-surface-container-low">
                <span className="text-[11px] uppercase font-label text-light-outline block">
                  Suggested Berth
                </span>
                <span className="font-medium text-light-primary">
                  {selectedRequest.recommendedBerth}
                </span>
              </div>
            </div>

            <div className="rounded-md border border-ocean-teal/40 bg-ocean-teal/5 p-4 space-y-1.5">
              <div className="flex items-center gap-2 font-label text-label-sm text-light-primary uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Illustrative AI Estimation Summary</span>
              </div>
              <p className="text-body-sm text-light-on-surface">
                Est. Unloading Duration:{' '}
                <strong>{selectedRequest.estimatedUnloadDuration}</strong> · Est. Waiting Time:{' '}
                <strong>{selectedRequest.estimatedWaitTime}</strong>
              </p>
              <p className="text-[12px] text-light-on-surface-variant">
                {selectedRequest.aiConfidenceNote}
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => updateStatus(selectedRequest.id, 'Rejected')}
                className="px-4 py-2 rounded border border-light-error/50 text-light-error font-label text-label-sm hover:bg-light-error/10"
              >
                Reject (Mock)
              </button>
              <button
                type="button"
                onClick={() => updateStatus(selectedRequest.id, 'Approved')}
                className="px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-sm hover:bg-maritime-blue"
              >
                Approve Slot (Mock)
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
