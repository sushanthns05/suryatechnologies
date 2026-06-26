import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import GroupIcon from '@mui/icons-material/Group';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import ReviewsIcon from '@mui/icons-material/Reviews';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarsIcon from '@mui/icons-material/Stars';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import ForumIcon from '@mui/icons-material/Forum';
import EventIcon from '@mui/icons-material/Event';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HistoryIcon from '@mui/icons-material/History';
import SecurityIcon from '@mui/icons-material/Security';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

import AiManagerWidget from '../components/AiManagerWidget';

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
      title: 'Core Leadership',
      items: [
        { name: 'Executive Dashboard', path: '/', icon: <DashboardIcon /> },
        { name: 'Analytics Center', path: '/analytics', icon: <AssessmentIcon /> },
        { name: 'Risk Monitoring', path: '/risks', icon: <WarningAmberIcon /> },
      ]
    },
    {
      title: 'Team Management',
      items: [
        { name: 'Team Performance', path: '/performance', icon: <GroupIcon /> },
        { name: 'Skill Matrix', path: '/skills', icon: <LightbulbIcon /> },
        { name: 'Employee Reviews', path: '/reviews', icon: <ReviewsIcon /> },
        { name: 'Promotions', path: '/promotions', icon: <TrendingUpIcon /> },
        { name: 'Recognition', path: '/recognition', icon: <StarsIcon /> },
      ]
    },
    {
      title: 'Operations & Projects',
      items: [
        { name: 'Project Command', path: '/projects', icon: <AccountTreeIcon /> },
        { name: 'Department Budget', path: '/budget', icon: <AccountBalanceWalletIcon /> },
        { name: 'Product Ecosystem', path: '/products', icon: <ArchitectureIcon /> },
      ]
    },
    {
      title: 'Collaboration',
      items: [
        { name: 'Team Chat', path: '/chat', icon: <ForumIcon /> },
        { name: 'Meetings', path: '/meetings', icon: <EventIcon /> },
        { name: 'Recruitment', path: '/recruitment', icon: <PersonAddIcon /> },
      ]
    },
    {
      title: 'System & Security',
      items: [
        { name: 'Audit Logs', path: '/audit', icon: <HistoryIcon /> },
        { name: 'Security Center', path: '/security', icon: <SecurityIcon /> },
      ]
    }
  ];

  const getActiveTitle = () => {
    for (const group of navGroups) {
      const activeItem = group.items.find(item => item.path === location.pathname);
      if (activeItem) return activeItem.name;
    }
    return 'Manager Portal';
  };

  return (
    <div className="flex h-screen bg-[#0b1120] text-slate-200 overflow-hidden">
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 glass-panel border-r border-slate-700/50 flex flex-col z-20 relative"
      >
        <div className="p-6 flex items-center space-x-3 border-b border-slate-700/50">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white shadow-lg p-1">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-bold text-lg text-blue-400 block">Manager Portal</span>
            <p className="text-xs text-slate-400 mt-1">{currentUser?.team}</p>
          </div>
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
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <ExitToAppIcon />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        <header className="h-16 glass-panel border-b border-slate-700/50 flex items-center px-8 z-10 sticky top-0">
          <h2 className="text-xl font-semibold text-white">
            {getActiveTitle()}
          </h2>
        </header>

        <main className="flex-1 overflow-y-auto p-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-7xl mx-auto h-full"
          >
            <Outlet />
          </motion.div>
        </main>

        <AiManagerWidget />
      </div>
    </div>
  );
}
