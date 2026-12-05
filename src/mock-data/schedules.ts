export interface ScheduleSlot {
  id: string;
  berth: string;
  vesselName: string;
  cargoSummary: string;
  arrivalHour: number;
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
  label: 'Conventional Requested Slots (Infeasible)',
  avgWaitHours: '2.45 hrs',
  conflictsCount: 2,
  berthUtilization: '43.1%',
  summaryNote:
    'Two berth overlaps and incompatible cargo assignments; requested slots are not executable.',
  slots: [
    {
      id: 'CS-1',
      berth: 'Jetty B-01',
      vesselName: 'MV Meghna Star',
      cargoSummary: '4,800 MT Clinker',
      arrivalHour: 6.25,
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
      arrivalHour: 8.5,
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
      arrivalHour: 7.1,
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
      arrivalHour: 5.6,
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
      arrivalHour: 7.4,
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
      arrivalHour: 13.9,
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
  avgWaitHours: '1.13 hrs',
  conflictsCount: 0,
  berthUtilization: '43.1%',
  summaryNote:
    'Surma moves to B-04, Jamuna to B-05, Padma starts earlier and Teesta moves to B-01.',
  slots: [
    {
      id: 'OS-1',
      berth: 'Jetty B-01',
      vesselName: 'MV Meghna Star',
      cargoSummary: '4,800 MT Clinker',
      arrivalHour: 6.25,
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
      arrivalHour: 13.9,
      startHour: 15.0,
      durationHours: 4.0,
      waitHours: 1.1,
      status: 'Optimized Slot',
      colorVariant: 'turquoise',
    },
    {
      id: 'OS-3',
      berth: 'Jetty B-02',
      vesselName: 'MV Padma Express',
      cargoSummary: '320 TEU FMCG',
      arrivalHour: 7.1,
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
      arrivalHour: 5.6,
      startHour: 6.0,
      durationHours: 5.5,
      waitHours: 0.4,
      status: 'On Time',
      colorVariant: 'primary',
    },
    {
      id: 'OS-5',
      berth: 'Jetty B-05',
      vesselName: 'MV Jamuna Trader',
      cargoSummary: '240 TEU Yarn',
      arrivalHour: 7.4,
      startHour: 8.0,
      durationHours: 5.0,
      waitHours: 0.6,
      status: 'Optimized Slot',
      colorVariant: 'turquoise',
    },
    {
      id: 'OS-6',
      berth: 'Jetty B-04',
      vesselName: 'MV Surma Carrier',
      cargoSummary: '3,400 MT Grain',
      arrivalHour: 8.5,
      startHour: 11.75,
      durationHours: 6.0,
      waitHours: 3.25,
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
  proposedRevisedSlot: 'Jetty B-01 extends to 15:15 BST · Keep Teesta at B-01, 15:15–19:15 BST',
  cascadePrevented: 'Adds 15 minutes of waiting, assuming immediate berth turnaround.',
};
