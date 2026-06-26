import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import DashboardLayout from './pages/DashboardLayout';
import EmployeeDashboard from './pages/EmployeeDashboard';

import DigitalIdCard from './pages/DigitalIdCard';
import AttendanceAnalytics from './pages/AttendanceAnalytics';
import ProjectManagement from './pages/ProjectManagement';
import ProductDashboard from './pages/ProductDashboard';
import InternalMessaging from './pages/InternalMessaging';
import CompanyNews from './pages/CompanyNews';
import LearningHub from './pages/LearningHub';
import Gamification from './pages/Gamification';
import CareerGrowth from './pages/CareerGrowth';
import WellnessCenter from './pages/WellnessCenter';
import SecurityCenter from './pages/SecurityCenter';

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
            <Route index element={<EmployeeDashboard />} />
            <Route path="id-card" element={<DigitalIdCard />} />
            <Route path="attendance" element={<AttendanceAnalytics />} />
            <Route path="projects" element={<ProjectManagement />} />
            <Route path="products" element={<ProductDashboard />} />
            <Route path="messaging" element={<InternalMessaging />} />
            <Route path="news" element={<CompanyNews />} />
            <Route path="learning" element={<LearningHub />} />
            <Route path="gamification" element={<Gamification />} />
            <Route path="career" element={<CareerGrowth />} />
            <Route path="wellness" element={<WellnessCenter />} />
            <Route path="security" element={<SecurityCenter />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
