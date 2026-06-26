import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssignmentIcon from '@mui/icons-material/Assignment';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ForumIcon from '@mui/icons-material/Forum';
import CampaignIcon from '@mui/icons-material/Campaign';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import BadgeIcon from '@mui/icons-material/Badge';
import SecurityIcon from '@mui/icons-material/Security';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import ArchitectureIcon from '@mui/icons-material/Architecture';

import AiWidget from '../components/AiWidget';

export default function DashboardLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navGroups = [
    {
      title: 'Core',
      items: [
        { name: 'Dashboard', path: '/', icon: <DashboardIcon /> },
        { name: 'Digital ID Card', path: '/id-card', icon: <BadgeIcon /> },
      ]
    },
    {
      title: 'Operations & Tracking',
      items: [
        { name: 'Attendance & Analytics', path: '/attendance', icon: <AccessTimeIcon /> },
        { name: 'Project Management', path: '/projects', icon: <AssignmentIcon /> },
        { name: 'Product Ecosystem', path: '/products', icon: <ArchitectureIcon /> },
      ]
    },
    {
      title: 'Collaboration',
      items: [
        { name: 'Internal Messaging', path: '/messaging', icon: <ForumIcon /> },
        { name: 'Company News', path: '/news', icon: <CampaignIcon /> },
      ]
    },
    {
      title: 'Growth & Wellness',
      items: [
        { name: 'Learning Hub', path: '/learning', icon: <SchoolIcon /> },
        { name: 'Gamification', path: '/gamification', icon: <EmojiEventsIcon /> },
        { name: 'Career Roadmap', path: '/career', icon: <TrendingUpIcon /> },
        { name: 'Wellness Center', path: '/wellness', icon: <HealthAndSafetyIcon /> },
      ]
    },
    {
      title: 'Settings',
      items: [
        { name: 'Security Center', path: '/security', icon: <SecurityIcon /> },
      ]
    }
  ];

  // Helper to get active title
  const getActiveTitle = () => {
    for (const group of navGroups) {
      const activeItem = group.items.find(item => item.path === location.pathname);
      if (activeItem) return activeItem.name;
    }
    return 'Portal';
  };

  return (
    <div className="flex h-screen bg-[#0b1120] text-slate-200 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 glass-panel border-r border-slate-700/50 flex flex-col z-20 relative"
      >
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white shadow-lg p-1">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-lg text-white">Surya Tech</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-6 overflow-y-auto custom-scrollbar">
          {navGroups.map((group) => (
            <div key={group.title}>
              <h3 className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {group.title}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.name}
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all ${
                        isActive 
                          ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm' 
                          : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                      }`}
                    >
                      {React.cloneElement(item.icon, { fontSize: 'small' })}
                      <span className="font-medium text-sm">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center space-x-3 px-4 py-3 mb-2 rounded-lg bg-slate-800/50 border border-slate-700">
            <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center text-blue-200 font-bold uppercase">
              {currentUser?.displayName?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{currentUser?.displayName}</p>
              <p className="text-xs text-slate-400 truncate">{currentUser?.employeeId}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <ExitToAppIcon />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Top Header */}
        <header className="h-16 glass-panel border-b border-slate-700/50 flex items-center justify-between px-8 z-10 sticky top-0">
          <h2 className="text-xl font-semibold text-white">
            {getActiveTitle()}
          </h2>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-slate-800/80 text-slate-400 transition-colors relative">
              <NotificationsIcon />
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 max-w-7xl mx-auto h-full"
          >
            <Outlet />
          </motion.div>
        </main>
        
        {/* Floating AI Widget */}
        <AiWidget />
      </div>
    </div>
  );
}
