export interface ScheduleSlot {
  id: string;
  berth: string;
  vesselName: string;
  cargoSummary: string;
  startHour: number; // 6 to 22 (16-hour operating window)
  durationHours: number;
  waitHours: number;
  status: 'On Time' | 'Conflict Warning' | 'Optimized Slot' | 'Rescheduled';
  colorVariant: 'primary' | 'turquoise' | 'warning' | 'maritime';
}

export interface ScheduleScenario {
  label: string;
  avgWaitHours: string;
  conflictsCount: number;
  berthUtilization: string;
  summaryNote: string;
  slots: ScheduleSlot[];
}

export const CONVENTIONAL_SCHEDULE: ScheduleScenario = {
  label: 'Conventional First-Come Scheduling',
  avgWaitHours: '4.2 hrs',
  conflictsCount: 2,
  berthUtilization: '61%',
  summaryNote:
    'Unoptimized arrival-order assignment causes overlapping crane demand on Jetty B-01 and idle gap on Jetty B-02.',
  slots: [
    {
      id: 'CS-1',
      berth: 'Jetty B-01',
      vesselName: 'MV Meghna Star',
      cargoSummary: '4,800 MT Clinker',
      startHour: 6.25,
      durationHours: 7.5,
      waitHours: 0.0,
      status: 'On Time',
      colorVariant: 'primary',
    },
    {
      id: 'CS-2',
      berth: 'Jetty B-01',
      vesselName: 'MV Surma Carrier',
      cargoSummary: '3,400 MT Grain',
      startHour: 13.0,
      durationHours: 6.0,
      waitHours: 4.5,
      status: 'Conflict Warning',
      colorVariant: 'warning',
    },
    {
      id: 'CS-3',
      berth: 'Jetty B-02',
      vesselName: 'MV Padma Express',
      cargoSummary: '320 TEU FMCG',
      startHour: 10.5,
      durationHours: 6.5,
      waitHours: 3.4,
      status: 'On Time',
      colorVariant: 'maritime',
    },
    {
      id: 'CS-4',
      berth: 'Jetty B-03',
      vesselName: 'MV Karnafuli',
      cargoSummary: '2,900 MT Steel',
      startHour: 6.0,
      durationHours: 5.5,
      waitHours: 0.4,
      status: 'On Time',
      colorVariant: 'primary',
    },
    {
      id: 'CS-5',
      berth: 'Jetty B-03',
      vesselName: 'MV Jamuna Trader',
      cargoSummary: '240 TEU Yarn',
      startHour: 11.2,
      durationHours: 5.0,
      waitHours: 3.8,
      status: 'Conflict Warning',
      colorVariant: 'warning',
    },
    {
      id: 'CS-6',
      berth: 'Jetty B-04',
      vesselName: 'MV Teesta Barges 04',
      cargoSummary: '1,800 MT Aggregate',
      startHour: 16.5,
      durationHours: 4.0,
      waitHours: 2.6,
      status: 'On Time',
      colorVariant: 'maritime',
    },
  ],
};

export const OPTIMIZED_SCHEDULE: ScheduleScenario = {
  label: 'Proposed BondorFlow Optimized Schedule (Illustrative)',
  avgWaitHours: '1.6 hrs',
  conflictsCount: 0,
  berthUtilization: '83%',
  summaryNote:
    'Rebalances MV Surma Carrier to Jetty B-04 and advances MV Padma Express to 08:30 BST on Jetty B-02, eliminating 2 overlap conflicts.',
  slots: [
    {
      id: 'OS-1',
      berth: 'Jetty B-01',
      vesselName: 'MV Meghna Star',
      cargoSummary: '4,800 MT Clinker',
      startHour: 6.25,
      durationHours: 7.5,
      waitHours: 0.0,
      status: 'On Time',
      colorVariant: 'primary',
    },
    {
      id: 'OS-2',
      berth: 'Jetty B-01',
      vesselName: 'MV Teesta Barges 04',
      cargoSummary: '1,800 MT Aggregate',
      startHour: 15.0,
      durationHours: 4.0,
      waitHours: 0.5,
      status: 'Optimized Slot',
      colorVariant: 'turquoise',
    },
    {
      id: 'OS-3',
      berth: 'Jetty B-02',
      vesselName: 'MV Padma Express',
      cargoSummary: '320 TEU FMCG',
      startHour: 8.5,
      durationHours: 6.5,
      waitHours: 1.4,
      status: 'Optimized Slot',
      colorVariant: 'turquoise',
    },
    {
      id: 'OS-4',
      berth: 'Jetty B-03',
      vesselName: 'MV Karnafuli',
      cargoSummary: '2,900 MT Steel',
      startHour: 6.0,
      durationHours: 5.5,
      waitHours: 0.4,
      status: 'On Time',
      colorVariant: 'primary',
    },
    {
      id: 'OS-5',
      berth: 'Jetty B-03',
      vesselName: 'MV Jamuna Trader',
      cargoSummary: '240 TEU Yarn',
      startHour: 13.5,
      durationHours: 5.0,
      waitHours: 0.3,
      status: 'Optimized Slot',
      colorVariant: 'turquoise',
    },
    {
      id: 'OS-6',
      berth: 'Jetty B-04',
      vesselName: 'MV Surma Carrier',
      cargoSummary: '3,400 MT Grain',
      startHour: 11.75,
      durationHours: 6.0,
      waitHours: 3.2,
      status: 'Optimized Slot',
      colorVariant: 'turquoise',
    },
  ],
};

export interface AdaptiveAdjustment {
  id: string;
  triggerEvent: string;
  affectedVessel: string;
  delayReported: string;
  originalSlot: string;
  proposedRevisedSlot: string;
  cascadePrevented: string;
}

export const MOCK_ADAPTIVE_RESCHEDULING: AdaptiveAdjustment = {
  id: 'ADP-209',
  triggerEvent: 'Grab Crane #1 Hydraulic Inspection Delay (Fictional Event)',
  affectedVessel: 'MV Meghna Star (Jetty B-01)',
  delayReported: '+1.5 hrs unloading extension',
  originalSlot: 'Jetty B-01 · 06:15 – 13:45 BST',
  proposedRevisedSlot: 'Jetty B-01 extends to 15:15 BST · Shift MV Teesta Barges 04 to Jetty B-05 (16:00 BST)',
  cascadePrevented: 'Avoids 1.7 hrs downstream anchorage wait for MV Teesta Barges 04',
};
