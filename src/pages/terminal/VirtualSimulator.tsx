import React, { useState } from 'react';
import { FlaskConical, Sliders, ArrowLeftRight } from 'lucide-react';
import { SIMULATOR_PRESETS } from '../../mock-data/simulation';
import { Terminal2DVisualizer } from '../../components/Terminal2DVisualizer';
import { DemoBanner } from '../../components/DemoBanner';

export const VirtualSimulator: React.FC = () => {
  const [presetKey, setPresetKey] = useState<'standard' | 'peak' | 'light'>('standard');
  const [scenarioView, setScenarioView] = useState<'conventional' | 'intelligent'>('intelligent');

  // Visual-only UI sliders initialized from the selected preset
  const preset = SIMULATOR_PRESETS[presetKey];
  const [vesselsInput, setVesselsInput] = useState<number>(preset.incomingVessels);
  const [berthsInput, setBerthsInput] = useState<number>(preset.availableBerths);
  const [unloadInput, setUnloadInput] = useState<number>(preset.avgUnloadHours);

  const handlePresetChange = (key: 'standard' | 'peak' | 'light') => {
    setPresetKey(key);
    const next = SIMULATOR_PRESETS[key];
    setVesselsInput(next.incomingVessels);
    setBerthsInput(next.availableBerths);
    setUnloadInput(next.avgUnloadHours);
  };

  const activeMetrics =
    scenarioView === 'intelligent' ? preset.intelligent : preset.conventional;

  return (
    <div className="space-y-6">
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
          <span>Fictional Demonstration Terminal · Simulated Data</span>
        </span>
      </div>

      <DemoBanner message="Interface Demonstration Only: Controls adjust the 2D visual layout and display predefined scenario comparison benchmarks. No real simulation mathematics or optimization algorithm is implemented." />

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
              className={`px-3.5 py-2 rounded border font-label text-label-sm transition-colors ${
                presetKey === k
                  ? 'border-ocean-teal bg-ocean-teal/10 text-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-ocean-teal'
              }`}
            >
              {SIMULATOR_PRESETS[k].name}
            </button>
          ))}
        </div>

        {/* Visual Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
          <div>
            <div className="flex justify-between font-label text-label-sm mb-1.5">
              <span className="text-light-on-surface-variant">Incoming Vessels</span>
              <span className="font-mono text-light-primary">{vesselsInput} vessels</span>
            </div>
            <input
              type="range"
              min={2}
              max={9}
              value={vesselsInput}
              onChange={(e) => setVesselsInput(Number(e.target.value))}
              className="w-full accent-ocean-teal"
            />
          </div>

          <div>
            <div className="flex justify-between font-label text-label-sm mb-1.5">
              <span className="text-light-on-surface-variant">Available Berths</span>
              <span className="font-mono text-light-primary">{berthsInput} berths</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={berthsInput}
              onChange={(e) => setBerthsInput(Number(e.target.value))}
              className="w-full accent-ocean-teal"
            />
          </div>

          <div>
            <div className="flex justify-between font-label text-label-sm mb-1.5">
              <span className="text-light-on-surface-variant">Est. Unloading Duration</span>
              <span className="font-mono text-light-primary">{unloadInput} hrs</span>
            </div>
            <input
              type="range"
              min={3}
              max={10}
              step={0.5}
              value={unloadInput}
              onChange={(e) => setUnloadInput(Number(e.target.value))}
              className="w-full accent-ocean-teal"
            />
          </div>
        </div>
      </div>

      {/* 2D Conceptual Terminal Canvas */}
      <Terminal2DVisualizer
        scenario={scenarioView}
        availableBerths={berthsInput}
        incomingVessels={vesselsInput}
        avgUnloadHours={unloadInput}
      />

      {/* Predefined Scenario Comparison Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className={`rounded-lg border p-5 space-y-4 ${
            scenarioView === 'conventional'
              ? 'border-warning bg-deep-ocean-navy text-industrial-white'
              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label text-label-sm uppercase opacity-75">
                Predefined Baseline Benchmark
              </span>
              <h3 className="font-headline text-title-lg">Conventional Scheduling</h3>
            </div>
            <span className="px-2.5 py-1 rounded-sm bg-warning/20 text-warning font-label text-label-sm">
              First-Come Queue
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded border border-current/15">
              <span className="text-[11px] uppercase opacity-70 block">Average Waiting Time</span>
              <span className="font-headline text-headline-md tabular-nums">
                {preset.conventional.avgWaitHours}
              </span>
            </div>
            <div className="p-3 rounded border border-current/15">
              <span className="text-[11px] uppercase opacity-70 block">Total Waiting Hours</span>
              <span className="font-headline text-headline-md tabular-nums">
                {preset.conventional.totalWaitHours}
              </span>
            </div>
            <div className="p-3 rounded border border-current/15">
              <span className="text-[11px] uppercase opacity-70 block">Berth Utilization</span>
              <span className="font-headline text-headline-md tabular-nums">
                {preset.conventional.berthUtilization}
              </span>
            </div>
            <div className="p-3 rounded border border-current/15">
              <span className="text-[11px] uppercase opacity-70 block">Est. Waiting Costs</span>
              <span className="font-headline text-headline-md text-warning tabular-nums">
                {preset.conventional.estWaitingCost}
              </span>
            </div>
          </div>
        </div>

        <div
          className={`rounded-lg border p-5 space-y-4 ${
            scenarioView === 'intelligent'
              ? 'border-turquoise-accent bg-deep-ocean-navy text-industrial-white'
              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label text-label-sm uppercase text-turquoise-accent">
                Predefined Modeled Benchmark
              </span>
              <h3 className="font-headline text-title-lg">Intelligent Scheduling</h3>
            </div>
            <span className="px-2.5 py-1 rounded-sm bg-turquoise-accent text-deep-ocean-navy font-label text-label-sm font-semibold">
              Illustrative Target
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded border border-ocean-teal/40">
              <span className="text-[11px] uppercase opacity-70 block">Average Waiting Time</span>
              <span className="font-headline text-headline-md text-turquoise-accent tabular-nums">
                {preset.intelligent.avgWaitHours}
              </span>
            </div>
            <div className="p-3 rounded border border-ocean-teal/40">
              <span className="text-[11px] uppercase opacity-70 block">Total Waiting Hours</span>
              <span className="font-headline text-headline-md text-turquoise-accent tabular-nums">
                {preset.intelligent.totalWaitHours}
              </span>
            </div>
            <div className="p-3 rounded border border-ocean-teal/40">
              <span className="text-[11px] uppercase opacity-70 block">Berth Utilization</span>
              <span className="font-headline text-headline-md text-turquoise-accent tabular-nums">
                {preset.intelligent.berthUtilization}
              </span>
            </div>
            <div className="p-3 rounded border border-ocean-teal/40">
              <span className="text-[11px] uppercase opacity-70 block">Est. Waiting Costs</span>
              <span className="font-headline text-headline-md text-turquoise-accent tabular-nums">
                {preset.intelligent.estWaitingCost}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex items-center justify-between gap-4 text-body-sm text-light-on-surface-variant">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-light-primary shrink-0" />
          <span>
            Active comparison view: <strong>{scenarioView.toUpperCase()}</strong> ({preset.name}) —
            Showing predefined average wait of <strong>{activeMetrics.avgWaitHours}</strong>.
          </span>
        </div>
      </div>
    </div>
  );
};
