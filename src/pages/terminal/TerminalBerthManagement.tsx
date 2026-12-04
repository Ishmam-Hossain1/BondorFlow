import React, { useState } from 'react';
import { Building2, Anchor, Plus, Pencil, MapPin, Clock } from 'lucide-react';
import { MOCK_TERMINALS, MOCK_BERTHS, TerminalProfile, BerthUnit } from '../../mock-data/terminals';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { DemoBanner } from '../../components/DemoBanner';

interface TerminalBerthManagementProps {
  defaultTab?: 'terminals' | 'berths';
}

export const TerminalBerthManagement: React.FC<TerminalBerthManagementProps> = ({
  defaultTab = 'terminals',
}) => {
  const [activeTab, setActiveTab] = useState<'terminals' | 'berths'>(defaultTab);
  const [terminals, setTerminals] = useState<TerminalProfile[]>(MOCK_TERMINALS);
  const [berths, setBerths] = useState<BerthUnit[]>(MOCK_BERTHS);

  const [terminalModalOpen, setTerminalModalOpen] = useState(false);
  const [editingTerminal, setEditingTerminal] = useState<TerminalProfile | null>(null);
  const [berthModalOpen, setBerthModalOpen] = useState(false);
  const [editingBerth, setEditingBerth] = useState<BerthUnit | null>(null);

  // Form states (in-memory UI demonstration only)
  const [tName, setTName] = useState('');
  const [tLocation, setTLocation] = useState('');
  const [tType, setTType] = useState<TerminalProfile['terminalType']>('Private Jetty');
  const [tHours, setTHours] = useState('06:00 – 22:00 BST');
  const [tBerths, setTBerths] = useState('4');
  const [tCargo, setTCargo] = useState('Containerized, Clinker & Bulk');

  const [bCode, setBCode] = useState('');
  const [bCapacity, setBCapacity] = useState('10,000 DWT');
  const [bCargo, setBCargo] = useState('Containerized');
  const [bHours, setBHours] = useState('06:00 – 22:00 BST');
  const [bStatus, setBStatus] = useState<BerthUnit['status']>('Available');

  const openAddTerminal = () => {
    setEditingTerminal(null);
    setTName('');
    setTLocation('');
    setTType('Private Jetty');
    setTHours('06:00 – 22:00 BST');
    setTBerths('4');
    setTCargo('Containerized, Steel Coils');
    setTerminalModalOpen(true);
  };

  const openEditTerminal = (t: TerminalProfile) => {
    setEditingTerminal(t);
    setTName(t.name);
    setTLocation(t.location);
    setTType(t.terminalType);
    setTHours(t.operatingHours);
    setTBerths(String(t.berthCount));
    setTCargo(t.supportedCargoTypes.join(', '));
    setTerminalModalOpen(true);
  };

  const handleSaveTerminal = (e: React.FormEvent) => {
    e.preventDefault();
    const cargoList = tCargo
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);
    if (editingTerminal) {
      setTerminals((prev) =>
        prev.map((item) =>
          item.id === editingTerminal.id
            ? {
                ...item,
                name: tName || item.name,
                location: tLocation || item.location,
                terminalType: tType,
                operatingHours: tHours,
                berthCount: Number(tBerths) || item.berthCount,
                supportedCargoTypes: cargoList.length ? cargoList : item.supportedCargoTypes,
              }
            : item
        )
      );
    } else {
      const newT: TerminalProfile = {
        id: `TRM-0${terminals.length + 1}`,
        name: tName || 'New Demo River Terminal',
        location: tLocation || 'Meghna Industrial Zone',
        terminalType: tType,
        operatingHours: tHours,
        berthCount: Number(tBerths) || 3,
        availableBerths: 2,
        supportedCargoTypes: cargoList.length ? cargoList : ['General Cargo'],
        estimatedWaitHours: 1.2,
        utilizationPercent: 65,
        status: 'Operational',
      };
      setTerminals((prev) => [newT, ...prev]);
    }
    setTerminalModalOpen(false);
  };

  const openAddBerth = () => {
    setEditingBerth(null);
    setBCode(`Jetty B-0${berths.length + 1}`);
    setBCapacity('12,000 DWT');
    setBCargo('Containerized');
    setBHours('06:00 – 22:00 BST');
    setBStatus('Available');
    setBerthModalOpen(true);
  };

  const openEditBerth = (b: BerthUnit) => {
    setEditingBerth(b);
    setBCode(b.code);
    setBCapacity(b.capacityDwt);
    setBCargo(b.supportedCargo);
    setBHours(b.operatingHours);
    setBStatus(b.status);
    setBerthModalOpen(true);
  };

  const handleSaveBerth = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBerth) {
      setBerths((prev) =>
        prev.map((item) =>
          item.id === editingBerth.id
            ? {
                ...item,
                code: bCode || item.code,
                capacityDwt: bCapacity,
                supportedCargo: bCargo,
                operatingHours: bHours,
                status: bStatus,
              }
            : item
        )
      );
    } else {
      const newB: BerthUnit = {
        id: `BR-0${berths.length + 1}`,
        terminalId: 'TRM-01',
        terminalName: 'Chattogram Riverine Jetty A',
        code: bCode || `Jetty B-0${berths.length + 1}`,
        capacityDwt: bCapacity,
        supportedCargo: bCargo,
        operatingHours: bHours,
        status: bStatus,
        nextSlot: 'Immediate',
      };
      setBerths((prev) => [...prev, newB]);
    }
    setBerthModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Infrastructure Configuration (Mockup)
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Terminal &amp; Berth Management
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openAddTerminal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
          >
            <Plus className="w-4 h-4 text-light-primary" />
            <span>Add Terminal</span>
          </button>
          <button
            type="button"
            onClick={openAddBerth}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Berth</span>
          </button>
        </div>
      </div>

      <DemoBanner message="UI Demonstration: Adding or editing terminals and berths updates this temporary view state only. No database or backend persistence exists." />

      {/* Section Tabs */}
      <div className="flex items-center gap-2 border-b border-light-outline-variant">
        <button
          type="button"
          onClick={() => setActiveTab('terminals')}
          className={`px-4 py-2.5 font-label text-label-lg border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'terminals'
              ? 'border-ocean-teal text-light-primary'
              : 'border-transparent text-light-outline hover:text-light-on-surface'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Registered Terminals ({terminals.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('berths')}
          className={`px-4 py-2.5 font-label text-label-lg border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'berths'
              ? 'border-ocean-teal text-light-primary'
              : 'border-transparent text-light-outline hover:text-light-on-surface'
          }`}
        >
          <Anchor className="w-4 h-4" />
          <span>Berth Units ({berths.length})</span>
        </button>
      </div>

      {activeTab === 'terminals' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {terminals.map((t) => (
            <div
              key={t.id}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] text-light-primary">{t.id}</span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">{t.name}</h2>
                    <p className="text-body-sm text-light-on-surface-variant flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-light-outline" />
                      <span>{t.location}</span>
                    </p>
                  </div>
                  <StatusBadge label={t.status} dot />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 text-body-sm">
                  <div className="p-2.5 rounded bg-light-surface-container-low">
                    <span className="text-[11px] uppercase font-label text-light-outline block">
                      Terminal Type
                    </span>
                    <span className="font-medium text-light-on-surface">{t.terminalType}</span>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-container-low">
                    <span className="text-[11px] uppercase font-label text-light-outline block">
                      Number of Berths
                    </span>
                    <span className="font-medium text-light-on-surface tabular-nums">
                      {t.berthCount} Total ({t.availableBerths} Open)
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-container-low col-span-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-light-primary shrink-0" />
                    <span>
                      <strong className="font-medium">Operating Hours:</strong> {t.operatingHours}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] uppercase font-label text-light-outline block mb-1.5">
                    Supported Cargo Types
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {t.supportedCargoTypes.map((cargo) => (
                      <span
                        key={cargo}
                        className="px-2 py-0.5 rounded-sm bg-light-surface-container text-body-sm text-light-on-surface-variant"
                      >
                        {cargo}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
                <span className="text-body-sm text-light-outline">
                  Utilization: <strong className="text-light-primary">{t.utilizationPercent}%</strong>
                </span>
                <button
                  type="button"
                  onClick={() => openEditTerminal(t)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {berths.map((b) => (
            <div
              key={b.id}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] text-light-outline">{b.id}</span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">{b.code}</h3>
                  </div>
                  <StatusBadge label={b.status} dot />
                </div>

                <div className="space-y-2 text-body-sm text-light-on-surface-variant">
                  <div className="flex justify-between">
                    <span className="text-light-outline">Capacity:</span>
                    <span className="font-medium text-light-on-surface">{b.capacityDwt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-light-outline">Cargo Type:</span>
                    <span className="font-medium text-light-on-surface">{b.supportedCargo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-light-outline">Operating Hours:</span>
                    <span className="font-medium text-light-on-surface">{b.operatingHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
                <span className="text-[12px] text-light-outline">
                  Slot: <span className="font-mono text-light-primary">{b.nextSlot}</span>
                </span>
                <button
                  type="button"
                  onClick={() => openEditBerth(b)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant hover:border-ocean-teal font-label text-label-sm text-light-on-surface transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Terminal Form Modal */}
      <Modal
        isOpen={terminalModalOpen}
        onClose={() => setTerminalModalOpen(false)}
        title={editingTerminal ? 'Edit Terminal Profile (Mockup)' : 'Add New Terminal (Mockup)'}
        subtitle="Frontend-only form demonstration — changes are temporary in-memory UI state"
      >
        <form onSubmit={handleSaveTerminal} className="space-y-4">
          <div>
            <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
              Terminal Name
            </label>
            <input
              type="text"
              required
              value={tName}
              onChange={(e) => setTName(e.target.value)}
              placeholder="e.g., Payra Inland Container Jetty"
              className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Location
              </label>
              <input
                type="text"
                required
                value={tLocation}
                onChange={(e) => setTLocation(e.target.value)}
                placeholder="e.g., Patenga, Chattogram"
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Terminal Type
              </label>
              <select
                value={tType}
                onChange={(e) => setTType(e.target.value as TerminalProfile['terminalType'])}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              >
                <option value="Private Jetty">Private Jetty</option>
                <option value="Inland Cargo Terminal">Inland Cargo Terminal</option>
                <option value="Seaport Cargo Berth">Seaport Cargo Berth</option>
                <option value="Industrial Bulk Jetty">Industrial Bulk Jetty</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Operating Hours
              </label>
              <input
                type="text"
                value={tHours}
                onChange={(e) => setTHours(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Number of Berths
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={tBerths}
                onChange={(e) => setTBerths(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
              Supported Cargo Types (comma-separated)
            </label>
            <input
              type="text"
              value={tCargo}
              onChange={(e) => setTCargo(e.target.value)}
              className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setTerminalModalOpen(false)}
              className="px-4 py-2 rounded border border-light-outline-variant text-label-lg text-light-on-surface-variant"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-lg hover:bg-maritime-blue"
            >
              Preview Save
            </button>
          </div>
        </form>
      </Modal>

      {/* Berth Form Modal */}
      <Modal
        isOpen={berthModalOpen}
        onClose={() => setBerthModalOpen(false)}
        title={editingBerth ? `Edit ${editingBerth.code} (Mockup)` : 'Add New Berth (Mockup)'}
        subtitle="Frontend-only form demonstration — changes are temporary in-memory UI state"
      >
        <form onSubmit={handleSaveBerth} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Berth Identification
              </label>
              <input
                type="text"
                required
                value={bCode}
                onChange={(e) => setBCode(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Capacity
              </label>
              <input
                type="text"
                value={bCapacity}
                onChange={(e) => setBCapacity(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Supported Cargo Type
              </label>
              <input
                type="text"
                value={bCargo}
                onChange={(e) => setBCargo(e.target.value)}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                Availability Status
              </label>
              <select
                value={bStatus}
                onChange={(e) => setBStatus(e.target.value as BerthUnit['status'])}
                className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
              >
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
              Operating Hours
            </label>
            <input
              type="text"
              value={bHours}
              onChange={(e) => setBHours(e.target.value)}
              className="w-full rounded border border-light-outline-variant px-3 py-2 text-body-md focus:border-ocean-teal focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setBerthModalOpen(false)}
              className="px-4 py-2 rounded border border-light-outline-variant text-label-lg text-light-on-surface-variant"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent font-label text-label-lg hover:bg-maritime-blue"
            >
              Preview Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
