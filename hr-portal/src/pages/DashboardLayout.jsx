import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import PaymentsIcon from '@mui/icons-material/Payments';

import PersonAddIcon from '@mui/icons-material/PersonAdd';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import DescriptionIcon from '@mui/icons-material/Description';
import FolderSharedIcon from '@mui/icons-material/FolderShared';

import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SchoolIcon from '@mui/icons-material/School';
import SpaIcon from '@mui/icons-material/Spa';
import PolicyIcon from '@mui/icons-material/Policy';
import CampaignIcon from '@mui/icons-material/Campaign';

import AnalyticsIcon from '@mui/icons-material/Analytics';
import LogoutIcon from '@mui/icons-material/Logout';
import AiHrWidget from './AiHrWidget';

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('hr_auth');
    navigate('/login');
  };

  const navGroups = [
    {
      title: "Core Operations",
      items: [
        { name: 'HR Dashboard', path: '/', icon: <DashboardIcon /> },
        { name: 'Employee Directory', path: '/employees', icon: <PeopleIcon /> },
        { name: 'Attendance & Time', path: '/attendance', icon: <AccessTimeIcon /> },
        { name: 'Leave Management', path: '/leave', icon: <EventAvailableIcon /> },
        { name: 'Payroll & Comp', path: '/payroll', icon: <PaymentsIcon /> },
      ]
    },
    {
      title: "Talent Acquisition",
      items: [
        { name: 'Recruitment Hub', path: '/recruitment', icon: <PersonAddIcon /> },
        { name: 'Interview Scheduler', path: '/interviews', icon: <QuestionAnswerIcon /> },
        { name: 'Offer Letters', path: '/offers', icon: <DescriptionIcon /> },
        { name: 'Document Center', path: '/documents', icon: <FolderSharedIcon /> },
      ]
    },
    {
      title: "Growth & Culture",
      items: [
        { name: 'Performance', path: '/performance', icon: <TrendingUpIcon /> },
        { name: 'Training & L&D', path: '/training', icon: <SchoolIcon /> },
        { name: 'Employee Welfare', path: '/welfare', icon: <SpaIcon /> },
        { name: 'Company Policies', path: '/policies', icon: <PolicyIcon /> },
        { name: 'Global Announcements', path: '/announcements', icon: <CampaignIcon /> },
      ]
    },
    {
      title: "Insights",
      items: [
        { name: 'Analytics Center', path: '/analytics', icon: <AnalyticsIcon /> },
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-[#0b1120] text-slate-300 overflow-hidden font-sans">
      
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 border-r border-slate-700/50 bg-[#0f172a]/80 backdrop-blur-xl flex flex-col z-20">
        <div className="p-6 border-b border-slate-700/50 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold tracking-wider">ST</span>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg tracking-tight leading-none">Surya HR</h2>
            <span className="text-xs text-blue-400 font-medium">Workforce Command</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar space-y-8">
          {navGroups.map((group, groupIdx) => (
            <div key={groupIdx}>
              <h3 className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                {group.title}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                        isActive 
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-medium shadow-[inset_0_0_15px_rgba(59,130,246,0.1)]' 
                          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      <span className={isActive ? 'text-blue-400' : 'text-slate-500'}>
                        {React.cloneElement(item.icon, { fontSize: 'small' })}
                      </span>
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-700/50">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-red-500/10 hover:text-red-400 text-slate-400 rounded-lg transition-colors border border-slate-700 hover:border-red-500/30 text-sm font-medium"
          >
            <LogoutIcon fontSize="small" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-gradient-to-br from-[#0b1120] via-[#0f172a] to-[#0b1120]">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-slate-700/50 bg-[#0f172a]/50 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div className="flex items-center text-sm font-medium text-slate-400">
            {navGroups.flatMap(g => g.items).find(i => i.path === location.pathname)?.name || 'Dashboard'}
          </div>
          <div className="flex items-center space-x-4">
             <div className="text-right">
               <p className="text-sm font-bold text-white leading-none">Kiran R</p>
               <p className="text-xs text-blue-400 mt-1">HR Director</p>
             </div>
             <div className="w-9 h-9 rounded-full bg-slate-700 border-2 border-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-[0_0_10px_rgba(59,130,246,0.5)]">
               KR
             </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8 relative z-0 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AiHrWidget />
    </div>
  );
}
