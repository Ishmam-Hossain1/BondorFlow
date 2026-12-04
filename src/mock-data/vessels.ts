export type VesselStatus = 'Requested' | 'Confirmed' | 'Waiting' | 'Unloading' | 'Completed';

export interface VesselRecord {
  id: string;
  name: string;
  registrationNumber: string;
  operatorName: string;
  vesselType: 'Coastal Container Feeder' | 'Inland Bulk Carrier' | 'River Barge' | 'General Cargo Vessel';
  cargoType: string;
  cargoQuantity: string;
  expectedArrival: string;
  assignedTerminal: string;
  assignedBerth: string;
  estimatedWaitHours: number;
  estimatedUnloadHours: number;
  estimatedWaitingCostBdt: string;
  status: VesselStatus;
  notes: string;
}

export const MOCK_VESSELS: VesselRecord[] = [
  {
    id: 'VSL-101',
    name: 'MV Padma Express',
    registrationNumber: 'BD-REG-4082',
    operatorName: 'Delta Maritime Lines',
    vesselType: 'Coastal Container Feeder',
    cargoType: 'Containerized FMCG',
    cargoQuantity: '320 TEU',
    expectedArrival: 'Today, 07:05 BST',
    assignedTerminal: 'Chattogram Riverine Jetty A',
    assignedBerth: 'Jetty B-02',
    estimatedWaitHours: 1.4,
    estimatedUnloadHours: 6.5,
    estimatedWaitingCostBdt: 'BDT 1.1L',
    status: 'Confirmed',
    notes: 'Requires twin-crane spreader gear on arrival.',
  },
  {
    id: 'VSL-102',
    name: 'MV Meghna Star',
    registrationNumber: 'BD-REG-3190',
    operatorName: 'Bengal River Freight Co.',
    vesselType: 'Inland Bulk Carrier',
    cargoType: 'Cement Clinker',
    cargoQuantity: '4,800 MT',
    expectedArrival: 'Today, 06:15 BST',
    assignedTerminal: 'Chattogram Riverine Jetty A',
    assignedBerth: 'Jetty B-01',
    estimatedWaitHours: 0.0,
    estimatedUnloadHours: 7.5,
    estimatedWaitingCostBdt: 'BDT 0.0L',
    status: 'Unloading',
    notes: 'Grab hopper conveyor discharging at 68% completion.',
  },
  {
    id: 'VSL-103',
    name: 'MV Surma Carrier',
    registrationNumber: 'BD-REG-5521',
    operatorName: 'Sylhet Waterways Ltd.',
    vesselType: 'General Cargo Vessel',
    cargoType: 'Wheat & Grain Bulk',
    cargoQuantity: '3,400 MT',
    expectedArrival: 'Today, 08:30 BST',
    assignedTerminal: 'Chattogram Riverine Jetty A',
    assignedBerth: 'Jetty B-04',
    estimatedWaitHours: 3.2,
    estimatedUnloadHours: 6.0,
    estimatedWaitingCostBdt: 'BDT 2.4L',
    status: 'Waiting',
    notes: 'Anchored at outer channel buoy #4 awaiting slot B-04.',
  },
  {
    id: 'VSL-104',
    name: 'MV Karnafuli',
    registrationNumber: 'BD-REG-2874',
    operatorName: 'Port City Shipping',
    vesselType: 'General Cargo Vessel',
    cargoType: 'Steel Coils',
    cargoQuantity: '2,900 MT',
    expectedArrival: 'Today, 05:45 BST',
    assignedTerminal: 'Chattogram Riverine Jetty A',
    assignedBerth: 'Jetty B-03',
    estimatedWaitHours: 0.4,
    estimatedUnloadHours: 5.5,
    estimatedWaitingCostBdt: 'BDT 0.3L',
    status: 'Unloading',
    notes: 'Heavy lift crane 02 operational; 2.1h remaining.',
  },
  {
    id: 'VSL-105',
    name: 'MV Jamuna Trader',
    registrationNumber: 'BD-REG-6104',
    operatorName: 'Delta Maritime Lines',
    vesselType: 'Coastal Container Feeder',
    cargoType: 'Textile Inputs & Yarn',
    cargoQuantity: '240 TEU',
    expectedArrival: 'Today, 13:15 BST',
    assignedTerminal: 'Chattogram Riverine Jetty A',
    assignedBerth: 'Jetty B-03 (Pending)',
    estimatedWaitHours: 1.9,
    estimatedUnloadHours: 5.0,
    estimatedWaitingCostBdt: 'BDT 1.4L',
    status: 'Requested',
    notes: 'Priority customs inspection pre-cleared.',
  },
  {
    id: 'VSL-106',
    name: 'MV Buriganga Bulk',
    registrationNumber: 'BD-REG-1942',
    operatorName: 'Narayanganj Logistics',
    vesselType: 'River Barge',
    cargoType: 'Bagged Fertilizer',
    cargoQuantity: '2,100 MT',
    expectedArrival: 'Yesterday, 19:20 BST',
    assignedTerminal: 'Narayanganj Inland Cargo Terminal',
    assignedBerth: 'Berth N-02',
    estimatedWaitHours: 0.8,
    estimatedUnloadHours: 4.5,
    estimatedWaitingCostBdt: 'BDT 0.6L',
    status: 'Completed',
    notes: 'Unloading completed cleanly ahead of night shift close.',
  },
  {
    id: 'VSL-107',
    name: 'MV Rupsha Voyager',
    registrationNumber: 'BD-REG-7338',
    operatorName: 'Delta Maritime Lines',
    vesselType: 'Inland Bulk Carrier',
    cargoType: 'Industrial Limestone',
    cargoQuantity: '4,100 MT',
    expectedArrival: 'Tomorrow, 09:00 BST',
    assignedTerminal: 'Mongla Delta Bulk Berth',
    assignedBerth: 'Berth M-01',
    estimatedWaitHours: 0.9,
    estimatedUnloadHours: 6.2,
    estimatedWaitingCostBdt: 'BDT 0.7L',
    status: 'Requested',
    notes: 'Requires dry-weather tarpaulin staging area.',
  },
];

export const MOCK_OPERATION_HISTORY = [
  {
    id: 'OP-881',
    vesselName: 'MV Buriganga Bulk',
    terminal: 'Narayanganj Inland Cargo Terminal',
    cargo: 'Bagged Fertilizer · 2,100 MT',
    date: '04 Dec 2026',
    waitTime: '0.8 hrs',
    unloadDuration: '4.5 hrs',
    estCost: 'BDT 0.6L',
    outcome: 'Completed',
  },
  {
    id: 'OP-874',
    vesselName: 'MV Padma Express',
    terminal: 'Chattogram Riverine Jetty A',
    cargo: 'Containerized FMCG · 295 TEU',
    date: '02 Dec 2026',
    waitTime: '1.1 hrs',
    unloadDuration: '5.8 hrs',
    estCost: 'BDT 0.9L',
    outcome: 'Completed',
  },
  {
    id: 'OP-862',
    vesselName: 'MV Rupsha Voyager',
    terminal: 'Mongla Delta Bulk Berth',
    cargo: 'Clinker Bulk · 3,850 MT',
    date: '29 Nov 2026',
    waitTime: '1.6 hrs',
    unloadDuration: '6.4 hrs',
    estCost: 'BDT 1.2L',
    outcome: 'Completed',
  },
];
