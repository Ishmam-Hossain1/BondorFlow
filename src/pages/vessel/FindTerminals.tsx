import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Clock, Anchor, ArrowRight } from 'lucide-react';
import { MOCK_TERMINALS } from '../../mock-data/terminals';
import { StatusBadge } from '../../components/StatusBadge';
import { DemoBanner } from '../../components/DemoBanner';

export const FindTerminals: React.FC = () => {
  const [query, setQuery] = useState('');
  const [cargoFilter, setCargoFilter] = useState('All');

  const filtered = MOCK_TERMINALS.filter((t) => {
    const matchesQuery =
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.location.toLowerCase().includes(query.toLowerCase());
    const matchesCargo =
      cargoFilter === 'All' ||
      t.supportedCargoTypes.some((c) => c.toLowerCase().includes(cargoFilter.toLowerCase()));
    return matchesQuery && matchesCargo;
  });

  return (
    <div className="space-y-6">
      <div>
        <span className="font-label text-label-sm uppercase text-light-primary">
          Terminal Discovery (Mock Directory)
        </span>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
          Find Terminals
        </h1>
      </div>

      <DemoBanner message="Illustrative Terminal Directory: Berth availability and waiting-time estimates are fictional demonstration figures." />

      {/* Search & Filter Controls */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by terminal name or location (e.g., Chattogram, Mongla)..."
            className="w-full pl-9 pr-3 py-2 rounded border border-light-outline-variant text-body-md focus:border-ocean-teal focus:outline-none"
          />
        </div>
        <select
          value={cargoFilter}
          onChange={(e) => setCargoFilter(e.target.value)}
          aria-label="Filter by cargo category"
          className="rounded border border-light-outline-variant px-3 py-2 text-body-md bg-light-surface-container-lowest focus:border-ocean-teal focus:outline-none"
        >
          <option value="All">All Cargo Categories</option>
          <option value="Containerized">Containerized</option>
          <option value="Clinker">Clinker &amp; Cement</option>
          <option value="Grain">Grain &amp; Agri-Bulk</option>
          <option value="Steel">Steel Coils</option>
          <option value="Coal">Coal &amp; Minerals</option>
        </select>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-10 text-center space-y-2">
          <p className="font-headline text-title-md text-light-on-surface">
            No matching terminals found
          </p>
          <p className="text-body-sm text-light-on-surface-variant">
            Clear your search query or select &ldquo;All Cargo Categories&rdquo; to view all mock
            terminals.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col justify-between gap-4 hover:border-ocean-teal transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-label text-[11px] uppercase text-light-primary">
                      {t.terminalType}
                    </span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">{t.name}</h2>
                    <p className="text-body-sm text-light-on-surface-variant flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-light-outline" />
                      <span>{t.location}</span>
                    </p>
                  </div>
                  <StatusBadge label={t.status} dot />
                </div>

                <div className="grid grid-cols-3 gap-2 text-body-sm">
                  <div className="p-2.5 rounded bg-light-surface-container-low">
                    <span className="text-[11px] font-label uppercase text-light-outline block">
                      Berths Open
                    </span>
                    <span className="font-headline text-title-md text-light-primary tabular-nums inline-flex items-center gap-1">
                      <Anchor className="w-3.5 h-3.5" />
                      {t.availableBerths}/{t.berthCount}
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-container-low">
                    <span className="text-[11px] font-label uppercase text-light-outline block">
                      Est. Wait
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                      {t.estimatedWaitHours} hrs
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-container-low">
                    <span className="text-[11px] font-label uppercase text-light-outline block">
                      Hours
                    </span>
                    <span className="text-[12px] font-medium text-light-on-surface flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-light-outline shrink-0" />
                      <span className="truncate">{t.operatingHours}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {t.supportedCargoTypes.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 rounded-sm bg-light-surface-container text-[12px] text-light-on-surface-variant"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
                <span className="text-[12px] text-light-outline">
                  Illustrative Berth Availability
                </span>
                <Link
                  to={`/vessel/request-slot?terminal=${t.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-deep-ocean-navy text-turquoise-accent hover:bg-maritime-blue font-label text-label-sm transition-colors"
                >
                  <span>Request Unloading Slot</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
