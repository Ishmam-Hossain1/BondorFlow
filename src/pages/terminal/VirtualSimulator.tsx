
import React, { useState } from 'react';
import { FlaskConical, Sliders } from 'lucide-react';
import { SIMULATOR_PRESETS } from '../../mock-data/simulation';
import { Terminal2DVisualizer } from '../../components/Terminal2DVisualizer';
import { DemoBanner } from '../../components/DemoBanner';

export const VirtualSimulator: React.FC = () => {
  const [presetKey, setPresetKey] = useState<
    'standard' | 'peak' | 'light'
  >('standard');

  const [scenarioView, setScenarioView] = useState<
    'conventional' | 'intelligent'
  >('intelligent');

  const preset = SIMULATOR_PRESETS[presetKey];

  // Adjustable scenario controls
  const [vesselInput, setVesselInput] = useState<number>(
    SIMULATOR_PRESETS.standard.incomingVessels
  );

  const [berthInput, setBerthInput] = useState<number>(
    SIMULATOR_PRESETS.standard.availableBerths
  );

  // Update slider values when a preset is selected
  const handlePresetChange = (
    key: 'standard' | 'peak' | 'light'
  ) => {
    const selectedPreset = SIMULATOR_PRESETS[key];

    setPresetKey(key);
    setVesselInput(selectedPreset.incomingVessels);
    setBerthInput(selectedPreset.availableBerths);
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-sm uppercase text-light-primary">
            Conceptual 2D Environment · Non-Empirical
          </span>

          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface mt-0.5">
            Virtual Terminal Simulator
          </h1>
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-warning/60 bg-warning/10 font-label text-label-sm text-warning">
          <FlaskConical className="w-4 h-4" />
          <span>
            Fictional Demonstration Terminal · Simulated Data
          </span>
        </span>
      </div>

      <DemoBanner message="Interface Demonstration Only: Adjust vessel and berth availability to explore illustrative terminal layouts. No live simulation engine or optimization algorithm is implemented." />

      {/* Control Deck */}
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 space-y-5">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">

          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-light-primary" />

            <h2 className="font-headline text-title-md text-light-on-surface">
              Scenario Visual Controls &amp; Presets
            </h2>
          </div>

          {/* Conventional vs Intelligent Switcher */}
          <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-low p-1">

            <button
              type="button"
              onClick={() => setScenarioView('conventional')}
              aria-pressed={scenarioView === 'conventional'}
              className={`px-3.5 py-1.5 rounded font-label text-label-sm transition-colors ${
                scenarioView === 'conventional'
                  ? 'bg-warning text-deep-ocean-navy font-semibold'
                  : 'text-light-on-surface-variant'
              }`}
            >
              Conventional Scheduling
            </button>

            <button
              type="button"
              onClick={() => setScenarioView('intelligent')}
              aria-pressed={scenarioView === 'intelligent'}
              className={`px-3.5 py-1.5 rounded font-label text-label-sm transition-colors ${
                scenarioView === 'intelligent'
                  ? 'bg-deep-ocean-navy text-turquoise-accent font-semibold'
                  : 'text-light-on-surface-variant'
              }`}
            >
              Intelligent Scheduling
            </button>

          </div>
        </div>

        {/* Preset Buttons */}
        <div className="flex flex-wrap gap-2">

          {(['standard', 'peak', 'light'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => handlePresetChange(k)}
              aria-pressed={
                presetKey === k &&
                vesselInput === SIMULATOR_PRESETS[k].incomingVessels &&
                berthInput === SIMULATOR_PRESETS[k].availableBerths
              }
              className={`px-3.5 py-2 rounded border font-label text-label-sm transition-colors ${
                presetKey === k &&
                vesselInput === SIMULATOR_PRESETS[k].incomingVessels &&
                berthInput === SIMULATOR_PRESETS[k].availableBerths
                  ? 'border-ocean-teal bg-ocean-teal/10 text-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-ocean-teal'
              }`}
            >
              {SIMULATOR_PRESETS[k].name}
            </button>
          ))}

        </div>

        {/* Adjustable Scenario Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">

          {/* Incoming Vessels */}
          <div className="space-y-2">

            <div className="flex items-center justify-between">
              <label
                htmlFor="incoming-vessels"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Incoming Vessels
              </label>

              <span className="font-mono text-sm text-light-primary">
                {vesselInput} vessels
              </span>
            </div>

            <input
              id="incoming-vessels"
              type="range"
              min={2}
              max={9}
              step={1}
              value={vesselInput}
              onChange={(e) => setVesselInput(Number(e.target.value))}
              className="w-full cursor-pointer accent-ocean-teal"
            />

          </div>

          {/* Available Berths */}
          <div className="space-y-2">

            <div className="flex items-center justify-between">
              <label
                htmlFor="available-berths"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Available Berths
              </label>

              <span className="font-mono text-sm text-light-primary">
                {berthInput} berths
              </span>
            </div>

            <input
              id="available-berths"
              type="range"
              min={1}
              max={5}
              step={1}
              value={berthInput}
              onChange={(e) => setBerthInput(Number(e.target.value))}
              className="w-full cursor-pointer accent-ocean-teal"
            />

          </div>

        </div>

      </div>

      {/* 2D Conceptual Terminal Canvas */}
      <Terminal2DVisualizer
        scenario={scenarioView}
        availableBerths={berthInput}
        incomingVessels={vesselInput}
        avgUnloadHours={preset.avgUnloadHours}
      />

    </div>
  );
};
