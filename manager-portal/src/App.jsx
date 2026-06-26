import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import DashboardLayout from './pages/DashboardLayout';
import ManagerDashboard from './pages/ManagerDashboard';

import ExecutiveDashboard from './pages/ExecutiveDashboard';
import AnalyticsCenter from './pages/AnalyticsCenter';
import RiskMonitoring from './pages/RiskMonitoring';
import TeamPerformance from './pages/TeamPerformance';
import SkillMatrix from './pages/SkillMatrix';
import EmployeeReviews from './pages/EmployeeReviews';
import PromotionRecommendations from './pages/PromotionRecommendations';
import RecognitionSystem from './pages/RecognitionSystem';
import ProjectCommand from './pages/ProjectCommand';
import DepartmentBudget from './pages/DepartmentBudget';
import ProductDashboard from './pages/ProductDashboard';
import TeamChat from './pages/TeamChat';
import MeetingManagement from './pages/MeetingManagement';
import RecruitmentModule from './pages/RecruitmentModule';
import AuditLogs from './pages/AuditLogs';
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
            <Route index element={<ExecutiveDashboard />} />
            <Route path="analytics" element={<AnalyticsCenter />} />
            <Route path="risks" element={<RiskMonitoring />} />
            <Route path="performance" element={<TeamPerformance />} />
            <Route path="skills" element={<SkillMatrix />} />
            <Route path="reviews" element={<EmployeeReviews />} />
            <Route path="promotions" element={<PromotionRecommendations />} />
            <Route path="recognition" element={<RecognitionSystem />} />
            <Route path="projects" element={<ProjectCommand />} />
            <Route path="budget" element={<DepartmentBudget />} />
            <Route path="products" element={<ProductDashboard />} />
            <Route path="chat" element={<TeamChat />} />
            <Route path="meetings" element={<MeetingManagement />} />
            <Route path="recruitment" element={<RecruitmentModule />} />
            <Route path="audit" element={<AuditLogs />} />
            <Route path="security" element={<SecurityCenter />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
