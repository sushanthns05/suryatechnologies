import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import StasLogin from './pages/StasLogin';
import StasDashboardLayout from './pages/StasDashboardLayout';

import RecruitmentDashboard from './pages/RecruitmentDashboard';
import CodeReview from './pages/CodeReview';
import TechnicalInterview from './pages/TechnicalInterview';
import HrInterview from './pages/HrInterview';
import OfferGeneration from './pages/OfferGeneration';

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem('stas_auth') === 'true';
  return isAuth ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<StasLogin />} />
        
        <Route path="/" element={<ProtectedRoute><StasDashboardLayout /></ProtectedRoute>}>
          <Route index element={<RecruitmentDashboard />} />
          <Route path="round1-review" element={<CodeReview />} />
          <Route path="round2-tech" element={<TechnicalInterview />} />
          <Route path="round3-hr" element={<HrInterview />} />
          <Route path="offers" element={<OfferGeneration />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
