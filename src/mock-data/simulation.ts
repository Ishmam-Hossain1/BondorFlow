export interface SimulatorScenarioPreset {
  id: string;
  name: string;
  incomingVessels: number;
  availableBerths: number;
  avgUnloadHours: number;
}

export const SIMULATOR_PRESETS: Record<string, SimulatorScenarioPreset> = {
  standard: {
    id: 'standard',
    name: 'Standard Weekday Load (6 Vessels / 4 Berths)',
    incomingVessels: 6,
    availableBerths: 4,
    avgUnloadHours: 6,
  },
  peak: {
    id: 'peak',
    name: 'Peak Monsoon Surge (9 Vessels / 3 Berths)',
    incomingVessels: 9,
    availableBerths: 3,
    avgUnloadHours: 7.5,
  },
  light: {
    id: 'light',
    name: 'Off-Peak Window (4 Vessels / 5 Berths)',
    incomingVessels: 4,
    availableBerths: 5,
    avgUnloadHours: 5,
  },
};
