export type BookingRequestStatus = 'Pending Review' | 'Approved' | 'Rejected';

export interface BookingRequestItem {
  id: string;
  vesselName: string;
  vesselOperator: string;
  cargoType: string;
  cargoQuantity: string;
  expectedArrival: string;
  requestedDate: string;
  requestedWindow: string;
  estimatedUnloadDuration: string;
  estimatedWaitTime: string;
  terminalName: string;
  recommendedBerth: string;
  status: BookingRequestStatus;
  aiConfidenceNote: string;
}

export const MOCK_BOOKING_REQUESTS: BookingRequestItem[] = [
  {
    id: 'REQ-401',
    vesselName: 'MV Jamuna Trader',
    vesselOperator: 'Delta Maritime Lines',
    cargoType: 'Textile Inputs & Yarn',
    cargoQuantity: '240 TEU',
    expectedArrival: '05 Dec 2026, 13:15 BST',
    requestedDate: '05 Dec 2026',
    requestedWindow: '14:00 – 19:00 BST',
    estimatedUnloadDuration: '5.0 hrs',
    estimatedWaitTime: '0.8 hrs',
    terminalName: 'Chattogram Riverine Jetty A',
    recommendedBerth: 'Jetty B-03',
    status: 'Pending Review',
    aiConfidenceNote: 'Illustrative estimate derived from crane-rate baseline & 240 TEU volume.',
  },
  {
    id: 'REQ-402',
    vesselName: 'MV Rupsha Voyager',
    vesselOperator: 'Delta Maritime Lines',
    cargoType: 'Industrial Limestone',
    cargoQuantity: '4,100 MT',
    expectedArrival: '06 Dec 2026, 09:00 BST',
    requestedDate: '06 Dec 2026',
    requestedWindow: '09:30 – 15:45 BST',
    estimatedUnloadDuration: '6.2 hrs',
    estimatedWaitTime: '0.9 hrs',
    terminalName: 'Mongla Delta Bulk Berth',
    recommendedBerth: 'Berth M-01',
    status: 'Pending Review',
    aiConfidenceNote: 'Illustrative estimate assumes dual grab hopper deployment.',
  },
  {
    id: 'REQ-403',
    vesselName: 'MV Padma Express',
    vesselOperator: 'Delta Maritime Lines',
    cargoType: 'Containerized FMCG',
    cargoQuantity: '320 TEU',
    expectedArrival: '05 Dec 2026, 07:05 BST',
    requestedDate: '05 Dec 2026',
    requestedWindow: '08:30 – 15:00 BST',
    estimatedUnloadDuration: '6.5 hrs',
    estimatedWaitTime: '1.4 hrs',
    terminalName: 'Chattogram Riverine Jetty A',
    recommendedBerth: 'Jetty B-02',
    status: 'Approved',
    aiConfidenceNote: 'Slot aligned with tidal window and berth B-02 crane availability.',
  },
  {
    id: 'REQ-404',
    vesselName: 'MV Teesta Barges 04',
    vesselOperator: 'Northern River Freight',
    cargoType: 'Construction Sand & Aggregate',
    cargoQuantity: '1,800 MT',
    expectedArrival: '05 Dec 2026, 16:00 BST',
    requestedDate: '05 Dec 2026',
    requestedWindow: '16:30 – 20:30 BST',
    estimatedUnloadDuration: '4.0 hrs',
    estimatedWaitTime: '2.6 hrs',
    terminalName: 'Chattogram Riverine Jetty A',
    recommendedBerth: 'Jetty B-05',
    status: 'Pending Review',
    aiConfidenceNote: 'Evening peak congestion window; shifting to 18:00 reduces queue overlap.',
  },
  {
    id: 'REQ-405',
    vesselName: 'MV Shitalakshya Cargo',
    vesselOperator: 'Dhaka Inland Shipping',
    cargoType: 'Steel Rebars',
    cargoQuantity: '2,600 MT',
    expectedArrival: '04 Dec 2026, 11:00 BST',
    requestedDate: '04 Dec 2026',
    requestedWindow: '11:30 – 17:00 BST',
    estimatedUnloadDuration: '5.5 hrs',
    estimatedWaitTime: '4.1 hrs',
    terminalName: 'Narayanganj Inland Cargo Terminal',
    recommendedBerth: 'Berth N-01',
    status: 'Rejected',
    aiConfidenceNote: 'Incompatible crane capacity during scheduled berth maintenance.',
  },
];
