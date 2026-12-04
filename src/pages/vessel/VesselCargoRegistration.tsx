import React, { useState } from 'react';
import { Ship, PackagePlus, Plus, CheckCircle2 } from 'lucide-react';
import { MOCK_VESSELS, VesselRecord } from '../../mock-data/vessels';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { DemoBanner } from '../../components/DemoBanner';

interface VesselCargoRegistrationProps {
  defaultTab?: 'vessels' | 'cargo';
}

export const VesselCargoRegistration: React.FC<VesselCargoRegistrationProps> = ({
  defaultTab = 'vessels',
}) => {
  const [activeTab, setActiveTab] = useState<'vessels' | 'cargo'>(defaultTab);
  const [vessels, setVessels] = useState<VesselRecord[]>(
    MOCK_VESSELS.filter((v) => v.operatorName === 'Delta Maritime Lines')
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [formConfirmed, setFormConfirmed] = useState(false);

  // Form states (UI demonstration only — never persisted)
  const [vName, setVName] = useState('');
  const [vReg, setVReg] = useState('');
  const [vType, setVType] =
    useState<VesselRecord['vesselType']>('Coastal Container Feeder');
  const [cargoType, setCargoType] = useState('');
  const [cargoQty, setCargoQty] = useState('');
  const [arrivalDt, setArrivalDt] = useState('2026-12-06T10:30');
  const [notes, setNotes] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: VesselRecord = {
      id: `VSL-${110 + vessels.length}`,
      name: vName || 'MV Demo Vessel',
      registrationNumber: vReg || 'BD-REG-9012',
      operatorName: 'Delta Maritime Lines',
      vesselType: vType,
      cargoType: cargoType || 'General Container Cargo',
      cargoQuantity: cargoQty || '180 TEU',
      expectedArrival: arrivalDt.replace('T', ' ') + ' BST',
      assignedTerminal: 'Pending Terminal Selection',
      assignedBerth: 'Unassigned',
      estimatedWaitHours: 1.5,
      estimatedUnloadHours: 5.2,
      estimatedWaitingCostBdt: 'BDT 1.1L',
      status: 'Requested',
      notes: notes || 'Added via UI demonstration form.',
    };
    setVessels((prev) => [newEntry, ...prev]);
    setModalOpen(false);
    setFormConfirmed(true);
    setVName('');
    setVReg('');
    setCargoType('');
    setCargoQty('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Fleet &amp; Manifest Mockup
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Vessel &amp; Cargo Registration
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Vessel (Mock)</span>
        </button>
      </div>

      <DemoBanner message="Frontend-Only Registration UI: Submitting a vessel or cargo manifest updates temporary in-memory preview state only and is not saved to any database." />

      {formConfirmed && (
        <div className="rounded-md border border-success/40 bg-success/10 px-4 py-3 flex items-center justify-between gap-3 text-body-sm text-light-on-surface">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
            <span>
              <strong>Preview Added:</strong> Vessel entry displayed in the mock management table
              below (not persisted).
            </span>
          </div>
          <button
            type="button"
            onClick={() => setFormConfirmed(false)}
            className="text-label-sm text-light-primary hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-light-outline-variant">
        <button
          type="button"
          onClick={() => setActiveTab('vessels')}
          className={`px-4 py-2.5 font-label text-label-lg border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'vessels'
              ? 'border-ocean-teal text-light-primary'
              : 'border-transparent text-light-outline hover:text-light-on-surface'
          }`}
        >
          <Ship className="w-4 h-4" />
          <span>My Vessels ({vessels.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('cargo')}
          className={`px-4 py-2.5 font-label text-label-lg border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'cargo'
              ? 'border-ocean-teal text-light-primary'
              : 'border-transparent text-light-outline hover:text-light-on-surface'
          }`}
        >
          <PackagePlus className="w-4 h-4" />
          <span>Cargo Registration Form</span>
        </button>
      </div>

      {activeTab === 'vessels' ? (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Vessel Name
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Reg. Number
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Vessel Type
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Cargo &amp; Qty
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Expected Arrival
                  </th>
                  <th className="px-4 py-3 font-label text-label-sm uppercase text-light-outline">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {vessels.map((v) => (
                  <tr key={v.id} className="hover:bg-light-surface-container-low/60">
                    <td className="px-4 py-3 text-body-sm font-medium text-light-on-surface">
                      {v.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-body-sm text-light-on-surface-variant">
                      {v.registrationNumber}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {v.vesselType}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {v.cargoType} · {v.cargoQuantity}
                    </td>
                    <td className="px-4 py-3 text-body-sm text-light-on-surface-variant">
                      {v.expectedArrival}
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
      ) : (
        <form
          onSubmit={handleAddSubmit}
          className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 space-y-5 max-w-3xl"
        >
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Register Vessel &amp; Cargo Manifest (UI Mockup)
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Enter vessel specifications and cargo details to preview registration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Vessel Name
              </label>
              <input
                type="text"
                required
                value={vName}
                onChange={(e) => setVName(e.target.value)}
                placeholder="e.g., MV Sundarban Carrier"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Vessel Registration Number
              </label>
              <input
                type="text"
                required
                value={vReg}
                onChange={(e) => setVReg(e.target.value)}
                placeholder="e.g., BD-REG-8820"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Vessel Type
              </label>
              <select
                value={vType}
                onChange={(e) => setVType(e.target.value as VesselRecord['vesselType'])}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              >
                <option value="Coastal Container Feeder">Coastal Container Feeder</option>
                <option value="Inland Bulk Carrier">Inland Bulk Carrier</option>
                <option value="River Barge">River Barge</option>
                <option value="General Cargo Vessel">General Cargo Vessel</option>
              </select>
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Cargo Type
              </label>
              <input
                type="text"
                required
                value={cargoType}
                onChange={(e) => setCargoType(e.target.value)}
                placeholder="e.g., Clinker Bulk / Containerized FMCG"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Cargo Quantity
              </label>
              <input
                type="text"
                required
                value={cargoQty}
                onChange={(e) => setCargoQty(e.target.value)}
                placeholder="e.g., 3,500 MT or 250 TEU"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Expected Arrival Date &amp; Time
              </label>
              <input
                type="datetime-local"
                value={arrivalDt}
                onChange={(e) => setArrivalDt(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
              Additional Operational Information
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Draft requirements, crane gear notes, or priority cargo handling details..."
              className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-lg hover:bg-maritime-blue transition-colors"
            >
              Preview Vessel Registration
            </button>
          </div>
        </form>
      )}

      {/* Add Vessel Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Vessel to Fleet (Mockup)"
        subtitle="Temporary UI demonstration only — no database write"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Vessel Name
              </label>
              <input
                type="text"
                required
                value={vName}
                onChange={(e) => setVName(e.target.value)}
                placeholder="MV Sundarban Carrier"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Registration Number
              </label>
              <input
                type="text"
                required
                value={vReg}
                onChange={(e) => setVReg(e.target.value)}
                placeholder="BD-REG-8820"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Vessel Type
              </label>
              <select
                value={vType}
                onChange={(e) => setVType(e.target.value as VesselRecord['vesselType'])}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              >
                <option value="Coastal Container Feeder">Coastal Container Feeder</option>
                <option value="Inland Bulk Carrier">Inland Bulk Carrier</option>
                <option value="River Barge">River Barge</option>
                <option value="General Cargo Vessel">General Cargo Vessel</option>
              </select>
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Cargo Type
              </label>
              <input
                type="text"
                required
                value={cargoType}
                onChange={(e) => setCargoType(e.target.value)}
                placeholder="Containerized / Bulk"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Cargo Quantity
              </label>
              <input
                type="text"
                required
                value={cargoQty}
                onChange={(e) => setCargoQty(e.target.value)}
                placeholder="220 TEU"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Expected Arrival
              </label>
              <input
                type="datetime-local"
                value={arrivalDt}
                onChange={(e) => setArrivalDt(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
              Additional Operational Info
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional gear or draft notes"
              className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded border border-light-outline-variant text-label-lg text-light-on-surface-variant"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-lg"
            >
              Add to Preview
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
