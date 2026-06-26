import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import DashboardLayout from './pages/DashboardLayout';
import CeoDashboard from './pages/CeoDashboard';

import ExecutiveCommandCenter from './pages/ExecutiveCommandCenter';
import ControlTower from './pages/ControlTower';
import StrategicGoals from './pages/StrategicGoals';
import DigitalTwin from './pages/DigitalTwin';
import FinancialDashboard from './pages/FinancialDashboard';
import InvestorDashboard from './pages/InvestorDashboard';
import ProductDashboard from './pages/ProductDashboard';
import AdvancedAnalytics from './pages/AdvancedAnalytics';
import BoardMeetingCenter from './pages/BoardMeetingCenter';
import RiskManagement from './pages/RiskManagement';
import SecurityOperations from './pages/SecurityOperations';
import Sustainability from './pages/Sustainability';
import InnovationLab from './pages/InnovationLab';
import OrgChart from './pages/OrgChart';
import PromotionHiring from './pages/PromotionHiring';
import GlobalAnnouncements from './pages/GlobalAnnouncements';
import CompanyFeed from './pages/CompanyFeed';

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<ExecutiveCommandCenter />} />
            <Route path="control" element={<ControlTower />} />
            <Route path="goals" element={<StrategicGoals />} />
            <Route path="twin" element={<DigitalTwin />} />
            <Route path="finance" element={<FinancialDashboard />} />
            <Route path="investors" element={<InvestorDashboard />} />
            <Route path="products" element={<ProductDashboard />} />
            <Route path="analytics" element={<AdvancedAnalytics />} />
            <Route path="board" element={<BoardMeetingCenter />} />
            <Route path="risks" element={<RiskManagement />} />
            <Route path="soc" element={<SecurityOperations />} />
            <Route path="sustainability" element={<Sustainability />} />
            <Route path="innovation" element={<InnovationLab />} />
            <Route path="org" element={<OrgChart />} />
            <Route path="hiring" element={<PromotionHiring />} />
            <Route path="announcements" element={<GlobalAnnouncements />} />
            <Route path="feed" element={<CompanyFeed />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
