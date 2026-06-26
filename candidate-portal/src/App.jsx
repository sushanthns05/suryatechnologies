import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginRegister from './pages/LoginRegister';
import CandidateDashboard from './pages/CandidateDashboard';
import CodingAssessment from './pages/CodingAssessment';
import OfferAcceptance from './pages/OfferAcceptance';

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem('candidate_auth') === 'true';
  return isAuth ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginRegister />} />
        
        <Route path="/" element={<ProtectedRoute><CandidateDashboard /></ProtectedRoute>} />
        <Route path="/assessment" element={<ProtectedRoute><CodingAssessment /></ProtectedRoute>} />
        <Route path="/offer" element={<ProtectedRoute><OfferAcceptance /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
