import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PortalLayout } from './layouts/PortalLayout';
import { DemoJourneyBar } from './components/DemoJourneyBar';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { RoleSelectionPage } from './pages/public/RoleSelectionPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';

// Terminal Operator Pages
import { TerminalDashboard } from './pages/terminal/TerminalDashboard';
import { TerminalBerthManagement } from './pages/terminal/TerminalBerthManagement';
import { BookingRequests } from './pages/terminal/BookingRequests';
import { DigitalQueue } from './pages/terminal/DigitalQueue';
import { IntelligentScheduling } from './pages/terminal/IntelligentScheduling';
import { VirtualSimulator } from './pages/terminal/VirtualSimulator';
import { WaitingCostLedger } from './pages/terminal/WaitingCostLedger';
import { OperationalAnalytics } from './pages/terminal/OperationalAnalytics';

// Vessel Operator Pages
import { VesselDashboard } from './pages/vessel/VesselDashboard';
import { VesselCargoRegistration } from './pages/vessel/VesselCargoRegistration';
import { FindTerminals } from './pages/vessel/FindTerminals';
import { RequestUnloadingSlot } from './pages/vessel/RequestUnloadingSlot';
import { MyBookings } from './pages/vessel/MyBookings';
import { WaitingTimeEstimates } from './pages/vessel/WaitingTimeEstimates';
import { OperationHistory } from './pages/vessel/OperationHistory';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/roles" element={<RoleSelectionPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Terminal Operator Portal */}
        <Route path="/terminal" element={<PortalLayout role="terminal" />}>
          <Route index element={<TerminalDashboard />} />
          <Route
            path="management"
            element={<TerminalBerthManagement key="terminals" defaultTab="terminals" />}
          />
          <Route
            path="berths"
            element={<TerminalBerthManagement key="berths" defaultTab="berths" />}
          />
          <Route path="bookings" element={<BookingRequests />} />
          <Route path="queue" element={<DigitalQueue />} />
          <Route path="scheduling" element={<IntelligentScheduling />} />
          <Route path="simulator" element={<VirtualSimulator />} />
          <Route path="cost-ledger" element={<WaitingCostLedger />} />
          <Route path="analytics" element={<OperationalAnalytics />} />
        </Route>

        {/* Vessel Operator Portal */}
        <Route path="/vessel" element={<PortalLayout role="vessel" />}>
          <Route index element={<VesselDashboard />} />
          <Route
            path="vessels"
            element={<VesselCargoRegistration key="vessels" defaultTab="vessels" />}
          />
          <Route
            path="cargo"
            element={<VesselCargoRegistration key="cargo" defaultTab="cargo" />}
          />
          <Route path="terminals" element={<FindTerminals />} />
          <Route path="request-slot" element={<RequestUnloadingSlot />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="waiting-estimates" element={<WaitingTimeEstimates />} />
          <Route path="history" element={<OperationHistory />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <DemoJourneyBar />
    </BrowserRouter>
  );
}

export default App;
