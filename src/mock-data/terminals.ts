export interface TerminalProfile {
  id: string;
  name: string;
  location: string;
  terminalType: 'Private Jetty' | 'Inland Cargo Terminal' | 'Seaport Cargo Berth' | 'Industrial Bulk Jetty';
  operatingHours: string;
  berthCount: number;
  availableBerths: number;
  supportedCargoTypes: string[];
  estimatedWaitHours: number;
  utilizationPercent: number;
  status: 'Operational' | 'High Congestion' | 'Maintenance Window';
}

export interface BerthUnit {
  id: string;
  terminalId: string;
  terminalName: string;
  code: string;
  capacityDwt: string;
  supportedCargo: string;
  operatingHours: string;
  status: 'Available' | 'Occupied' | 'Scheduled' | 'Maintenance';
  currentVessel?: string;
  nextSlot?: string;
}

export const MOCK_TERMINALS: TerminalProfile[] = [
  {
    id: 'TRM-01',
    name: 'Chattogram Riverine Jetty A',
    location: 'Patenga Channel, Chattogram',
    terminalType: 'Private Jetty',
    operatingHours: '06:00 – 22:00 BST',
    berthCount: 6,
    availableBerths: 2,
    supportedCargoTypes: ['Containerized', 'Clinker & Cement', 'Steel Coils'],
    estimatedWaitHours: 1.4,
    utilizationPercent: 78,
    status: 'Operational',
  },
  {
    id: 'TRM-02',
    name: 'Narayanganj Inland Cargo Terminal',
    location: 'Shitalakshya River, Narayanganj',
    terminalType: 'Inland Cargo Terminal',
    operatingHours: '24 Hours (Shift-Based)',
    berthCount: 4,
    availableBerths: 1,
    supportedCargoTypes: ['Grain & Agri-Bulk', 'Bagged Fertilizer', 'Containerized'],
    estimatedWaitHours: 2.3,
    utilizationPercent: 84,
    status: 'High Congestion',
  },
  {
    id: 'TRM-03',
    name: 'Mongla Delta Bulk Berth',
    location: 'Pashur River, Mongla',
    terminalType: 'Seaport Cargo Berth',
    operatingHours: '05:30 – 23:30 BST',
    berthCount: 5,
    availableBerths: 3,
    supportedCargoTypes: ['Coal & Minerals', 'Project Cargo', 'Timber'],
    estimatedWaitHours: 0.9,
    utilizationPercent: 62,
    status: 'Operational',
  },
  {
    id: 'TRM-04',
    name: 'Ashuganj Industrial River Terminal',
    location: 'Meghna Basin, Brahmanbaria',
    terminalType: 'Industrial Bulk Jetty',
    operatingHours: '06:00 – 20:00 BST',
    berthCount: 3,
    availableBerths: 1,
    supportedCargoTypes: ['Industrial Raw Material', 'Liquid Bulk', 'Steel Coils'],
    estimatedWaitHours: 1.8,
    utilizationPercent: 71,
    status: 'Operational',
  },
];

export const MOCK_BERTHS: BerthUnit[] = [
  {
    id: 'BR-01',
    terminalId: 'TRM-01',
    terminalName: 'Chattogram Riverine Jetty A',
    code: 'Jetty B-01',
    capacityDwt: '12,000 DWT',
    supportedCargo: 'Clinker & Bulk',
    operatingHours: '06:00 – 22:00 BST',
    status: 'Occupied',
    currentVessel: 'MV Meghna Star',
    nextSlot: '14:20 BST',
  },
  {
    id: 'BR-02',
    terminalId: 'TRM-01',
    terminalName: 'Chattogram Riverine Jetty A',
    code: 'Jetty B-02',
    capacityDwt: '15,000 DWT',
    supportedCargo: 'Containerized',
    operatingHours: '06:00 – 22:00 BST',
    status: 'Available',
    nextSlot: '08:30 BST',
  },
  {
    id: 'BR-03',
    terminalId: 'TRM-01',
    terminalName: 'Chattogram Riverine Jetty A',
    code: 'Jetty B-03',
    capacityDwt: '10,500 DWT',
    supportedCargo: 'Steel Coils & General',
    operatingHours: '06:00 – 22:00 BST',
    status: 'Occupied',
    currentVessel: 'MV Karnafuli',
    nextSlot: '13:45 BST',
  },
  {
    id: 'BR-04',
    terminalId: 'TRM-01',
    terminalName: 'Chattogram Riverine Jetty A',
    code: 'Jetty B-04',
    capacityDwt: '8,000 DWT',
    supportedCargo: 'Grain & Agri-Bulk',
    operatingHours: '06:00 – 22:00 BST',
    status: 'Scheduled',
    currentVessel: 'MV Surma Carrier (Assigned)',
    nextSlot: '11:45 BST',
  },
  {
    id: 'BR-05',
    terminalId: 'TRM-01',
    terminalName: 'Chattogram Riverine Jetty A',
    code: 'Jetty B-05',
    capacityDwt: '9,500 DWT',
    supportedCargo: 'Containerized',
    operatingHours: '06:00 – 22:00 BST',
    status: 'Available',
    nextSlot: 'Immediate',
  },
  {
    id: 'BR-06',
    terminalId: 'TRM-01',
    terminalName: 'Chattogram Riverine Jetty A',
    code: 'Jetty B-06',
    capacityDwt: '7,000 DWT',
    supportedCargo: 'Bulk Raw Material',
    operatingHours: '08:00 – 18:00 BST',
    status: 'Maintenance',
    nextSlot: 'Tomorrow 08:00',
  },
];
