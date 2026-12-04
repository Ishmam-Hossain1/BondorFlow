export interface SimulatorScenarioPreset {
  id: string;
  name: string;
  incomingVessels: number;
  availableBerths: number;
  avgUnloadHours: number;
  conventional: {
    avgWaitHours: string;
    totalWaitHours: string;
    berthUtilization: string;
    estWaitingCost: string;
    waitingQueueCount: number;
  };
  intelligent: {
    avgWaitHours: string;
    totalWaitHours: string;
    berthUtilization: string;
    estWaitingCost: string;
    waitingQueueCount: number;
  };
}

export const SIMULATOR_PRESETS: Record<string, SimulatorScenarioPreset> = {
  standard: {
    id: 'standard',
    name: 'Standard Weekday Load (6 Vessels / 4 Berths)',
    incomingVessels: 6,
    availableBerths: 4,
    avgUnloadHours: 6,
    conventional: {
      avgWaitHours: '6.8 hrs',
      totalWaitHours: '81.6 hrs',
      berthUtilization: '58%',
      estWaitingCost: 'BDT 14.2L',
      waitingQueueCount: 4,
    },
    intelligent: {
      avgWaitHours: '2.4 hrs',
      totalWaitHours: '28.8 hrs',
      berthUtilization: '82%',
      estWaitingCost: 'BDT 5.1L',
      waitingQueueCount: 2,
    },
  },
  peak: {
    id: 'peak',
    name: 'Peak Monsoon Surge (9 Vessels / 3 Berths)',
    incomingVessels: 9,
    availableBerths: 3,
    avgUnloadHours: 7.5,
    conventional: {
      avgWaitHours: '11.4 hrs',
      totalWaitHours: '102.6 hrs',
      berthUtilization: '64%',
      estWaitingCost: 'BDT 22.8L',
      waitingQueueCount: 6,
    },
    intelligent: {
      avgWaitHours: '4.6 hrs',
      totalWaitHours: '41.4 hrs',
      berthUtilization: '89%',
      estWaitingCost: 'BDT 9.4L',
      waitingQueueCount: 3,
    },
  },
  light: {
    id: 'light',
    name: 'Off-Peak Window (4 Vessels / 5 Berths)',
    incomingVessels: 4,
    availableBerths: 5,
    avgUnloadHours: 5,
    conventional: {
      avgWaitHours: '2.9 hrs',
      totalWaitHours: '11.6 hrs',
      berthUtilization: '46%',
      estWaitingCost: 'BDT 2.7L',
      waitingQueueCount: 2,
    },
    intelligent: {
      avgWaitHours: '0.8 hrs',
      totalWaitHours: '3.2 hrs',
      berthUtilization: '68%',
      estWaitingCost: 'BDT 0.8L',
      waitingQueueCount: 0,
    },
  },
};
