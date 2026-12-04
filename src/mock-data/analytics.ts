export interface WaitingCostEntry {
  id: string;
  vesselName: string;
  berth: string;
  arrivalTime: string;
  waitingDurationHours: number;
  hourlyWaitingCostBdt: number;
  totalEstimatedCostBdt: number;
  operationalStatus: 'Unloading' | 'At Anchor' | 'Confirmed' | 'Completed';
}

export const MOCK_WAITING_COST_LEDGER: WaitingCostEntry[] = [
  {
    id: 'WCL-01',
    vesselName: 'MV Surma Carrier',
    berth: 'Jetty B-04',
    arrivalTime: '05 Dec, 08:30 BST',
    waitingDurationHours: 3.2,
    hourlyWaitingCostBdt: 75000,
    totalEstimatedCostBdt: 240000,
    operationalStatus: 'At Anchor',
  },
  {
    id: 'WCL-02',
    vesselName: 'MV Jamuna Trader',
    berth: 'Jetty B-03',
    arrivalTime: '05 Dec, 13:15 BST',
    waitingDurationHours: 1.9,
    hourlyWaitingCostBdt: 72000,
    totalEstimatedCostBdt: 136800,
    operationalStatus: 'Confirmed',
  },
  {
    id: 'WCL-03',
    vesselName: 'MV Padma Express',
    berth: 'Jetty B-02',
    arrivalTime: '05 Dec, 07:05 BST',
    waitingDurationHours: 1.4,
    hourlyWaitingCostBdt: 78000,
    totalEstimatedCostBdt: 109200,
    operationalStatus: 'Confirmed',
  },
  {
    id: 'WCL-04',
    vesselName: 'MV Buriganga Bulk',
    berth: 'Berth N-02',
    arrivalTime: '04 Dec, 19:20 BST',
    waitingDurationHours: 0.8,
    hourlyWaitingCostBdt: 68000,
    totalEstimatedCostBdt: 54400,
    operationalStatus: 'Completed',
  },
  {
    id: 'WCL-05',
    vesselName: 'MV Karnafuli',
    berth: 'Jetty B-03',
    arrivalTime: '05 Dec, 05:45 BST',
    waitingDurationHours: 0.4,
    hourlyWaitingCostBdt: 75000,
    totalEstimatedCostBdt: 30000,
    operationalStatus: 'Unloading',
  },
  {
    id: 'WCL-06',
    vesselName: 'MV Meghna Star',
    berth: 'Jetty B-01',
    arrivalTime: '05 Dec, 06:15 BST',
    waitingDurationHours: 0.0,
    hourlyWaitingCostBdt: 82000,
    totalEstimatedCostBdt: 0,
    operationalStatus: 'Unloading',
  },
];

export const DAILY_ARRIVALS_CHART_DATA = [
  { day: 'Sat', arrivals: 8, completed: 7, avgWait: 3.1 },
  { day: 'Sun', arrivals: 10, completed: 9, avgWait: 2.8 },
  { day: 'Mon', arrivals: 12, completed: 11, avgWait: 2.5 },
  { day: 'Tue', arrivals: 11, completed: 10, avgWait: 2.3 },
  { day: 'Wed', arrivals: 14, completed: 13, avgWait: 2.1 },
  { day: 'Thu', arrivals: 13, completed: 12, avgWait: 1.9 },
  { day: 'Fri', arrivals: 14, completed: 12, avgWait: 2.1 },
];

export const BERTH_UTILIZATION_CHART_DATA = [
  { berth: 'B-01', utilization: 86, unloadHours: 7.2 },
  { berth: 'B-02', utilization: 79, unloadHours: 6.4 },
  { berth: 'B-03', utilization: 84, unloadHours: 5.8 },
  { berth: 'B-04', utilization: 71, unloadHours: 6.0 },
  { berth: 'B-05', utilization: 68, unloadHours: 5.1 },
];

export const CONVENTIONAL_VS_OPTIMIZED_CHART_DATA = [
  { metric: 'Avg Wait (hrs)', conventional: 6.8, optimized: 2.4 },
  { metric: 'Berth Idle (hrs)', conventional: 5.2, optimized: 1.9 },
  { metric: 'Cost Index (BDT L)', conventional: 14.2, optimized: 5.1 },
];

export const WAITING_COST_TREND_DATA = [
  { day: 'Sat', conventionalCost: 13.5, modeledCost: 6.2 },
  { day: 'Sun', conventionalCost: 14.8, modeledCost: 5.9 },
  { day: 'Mon', conventionalCost: 15.2, modeledCost: 5.6 },
  { day: 'Tue', conventionalCost: 13.9, modeledCost: 5.2 },
  { day: 'Wed', conventionalCost: 14.6, modeledCost: 5.0 },
  { day: 'Thu', conventionalCost: 14.2, modeledCost: 4.8 },
];
