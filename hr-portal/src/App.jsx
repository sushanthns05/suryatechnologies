import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './pages/DashboardLayout';

import HrDashboard from './pages/HrDashboard';
import EmployeeManagement from './pages/EmployeeManagement';
import AttendanceManagement from './pages/AttendanceManagement';
import LeaveManagement from './pages/LeaveManagement';
import PayrollManagement from './pages/PayrollManagement';

import RecruitmentManagement from './pages/RecruitmentManagement';
import InterviewManagement from './pages/InterviewManagement';
import OfferLetterManagement from './pages/OfferLetterManagement';
import DocumentCenter from './pages/DocumentCenter';

import PerformanceManagement from './pages/PerformanceManagement';
import TrainingManagement from './pages/TrainingManagement';
import EmployeeWelfare from './pages/EmployeeWelfare';
import CompanyPolicies from './pages/CompanyPolicies';
import Announcements from './pages/Announcements';

import AnalyticsCenter from './pages/AnalyticsCenter';

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem('hr_auth') === 'true';
  return isAuth ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<HrDashboard />} />
          
          <Route path="employees" element={<EmployeeManagement />} />
          <Route path="attendance" element={<AttendanceManagement />} />
          <Route path="leave" element={<LeaveManagement />} />
          <Route path="payroll" element={<PayrollManagement />} />
          
          <Route path="recruitment" element={<RecruitmentManagement />} />
          <Route path="interviews" element={<InterviewManagement />} />
          <Route path="offers" element={<OfferLetterManagement />} />
          <Route path="documents" element={<DocumentCenter />} />
          
          <Route path="performance" element={<PerformanceManagement />} />
          <Route path="training" element={<TrainingManagement />} />
          <Route path="welfare" element={<EmployeeWelfare />} />
          <Route path="policies" element={<CompanyPolicies />} />
          <Route path="announcements" element={<Announcements />} />
          
          <Route path="analytics" element={<AnalyticsCenter />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
