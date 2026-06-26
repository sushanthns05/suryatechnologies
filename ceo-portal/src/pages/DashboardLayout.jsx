import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import CellTowerIcon from '@mui/icons-material/CellTower';
import AdjustIcon from '@mui/icons-material/Adjust';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import CandlestickChartIcon from '@mui/icons-material/CandlestickChart';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import InsightsIcon from '@mui/icons-material/Insights';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import SecurityIcon from '@mui/icons-material/Security';
import NatureIcon from '@mui/icons-material/Nature';
import ScienceIcon from '@mui/icons-material/Science';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import CampaignIcon from '@mui/icons-material/Campaign';
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

import AiCeoWidget from '../components/AiCeoWidget';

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
      title: 'Headquarters',
      items: [
        { name: 'Executive Command', path: '/', icon: <DashboardIcon /> },
        { name: 'Control Tower', path: '/control', icon: <CellTowerIcon /> },
        { name: 'Strategic Goals', path: '/goals', icon: <AdjustIcon /> },
        { name: 'Digital Twin', path: '/twin', icon: <TravelExploreIcon /> },
      ]
    },
    {
      title: 'Business & Finance',
      items: [
        { name: 'Financial Dashboard', path: '/finance', icon: <ShowChartIcon /> },
        { name: 'Investor Dashboard', path: '/investors', icon: <CandlestickChartIcon /> },
        { name: 'Product Ecosystem', path: '/products', icon: <ArchitectureIcon /> },
        { name: 'Advanced Analytics', path: '/analytics', icon: <InsightsIcon /> },
      ]
    },
    {
      title: 'Governance & Risk',
      items: [
        { name: 'Board Meeting Center', path: '/board', icon: <MeetingRoomIcon /> },
        { name: 'Risk Management', path: '/risks', icon: <WarningAmberIcon /> },
        { name: 'Security Ops Center', path: '/soc', icon: <SecurityIcon /> },
        { name: 'Sustainability', path: '/sustainability', icon: <NatureIcon /> },
        { name: 'Innovation Lab', path: '/innovation', icon: <ScienceIcon /> },
      ]
    },
    {
      title: 'People & Organization',
      items: [
        { name: 'Org Chart', path: '/org', icon: <AccountTreeIcon /> },
        { name: 'Promotion & Hiring', path: '/hiring', icon: <HowToRegIcon /> },
        { name: 'Global Announcements', path: '/announcements', icon: <CampaignIcon /> },
        { name: 'Company Feed', path: '/feed', icon: <DynamicFeedIcon /> },
      ]
    }
  ];

  const getActiveTitle = () => {
    for (const group of navGroups) {
      const activeItem = group.items.find(item => item.path === location.pathname);
      if (activeItem) return activeItem.name;
    }
    return 'Executive Portal';
  };

  return (
    <div className="flex h-screen bg-[#0b1120] text-slate-200 overflow-hidden">
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-72 glass-panel border-r border-slate-700/50 flex flex-col z-20 relative bg-gradient-to-b from-slate-900/90 to-slate-800/90"
      >
        <div className="p-8 border-b border-slate-700/50 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white shadow-lg p-1 shrink-0">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">
              CEO Portal
            </span>
            <p className="text-sm text-slate-400 mt-1">Welcome, {currentUser?.displayName}</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-6 overflow-y-auto custom-scrollbar">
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
                          ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30 shadow-sm' 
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
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-3 px-4 py-3 rounded-lg text-slate-300 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 hover:text-red-400 transition-all"
          >
            <ExitToAppIcon />
            <span className="font-bold tracking-wide">Secure Logout</span>
          </button>
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        <header className="h-20 glass-panel border-b border-slate-700/50 flex items-center justify-between px-10 z-10 sticky top-0">
          <h2 className="text-2xl font-bold text-white tracking-wide">
            {getActiveTitle()}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium px-4 py-1.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>System Optimal</span>
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-10 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 w-full h-full max-w-[1600px] mx-auto"
          >
            <Outlet />
          </motion.div>
        </main>

        <AiCeoWidget />
      </div>
    </div>
  );
}
