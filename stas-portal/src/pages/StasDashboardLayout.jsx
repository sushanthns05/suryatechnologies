import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import CodeIcon from '@mui/icons-material/Code';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import LogoutIcon from '@mui/icons-material/Logout';
import SuryaHiringAi from './SuryaHiringAi';

export default function StasDashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const role = localStorage.getItem('stas_role') || 'interviewer';

  const handleLogout = () => {
    localStorage.removeItem('stas_auth');
    localStorage.removeItem('stas_role');
    navigate('/login');
  };

  // Determine which nav items are visible based on role
  const allNavItems = [
    { name: 'Recruitment Dashboard', path: '/', icon: <DashboardIcon />, roles: ['ceo', 'hr', 'manager'] },
    { name: 'R1: Code Assessment Review', path: '/round1-review', icon: <CodeIcon />, roles: ['manager', 'interviewer', 'hr'] },
    { name: 'R2: Technical Interview', path: '/round2-tech', icon: <VideoCameraFrontIcon />, roles: ['manager', 'interviewer'] },
    { name: 'R3: HR & Exec Round', path: '/round3-hr', icon: <SupportAgentIcon />, roles: ['ceo', 'hr'] },
    { name: 'Offer Generation', path: '/offers', icon: <CardMembershipIcon />, roles: ['ceo', 'hr'] },
  ];

  const visibleNav = allNavItems.filter(item => item.roles.includes(role));

  const roleDisplay = {
    ceo: 'Chief Executive Officer',
    hr: 'Human Resources',
    manager: 'Department Manager',
    interviewer: 'Interview Panel'
  };

  return (
    <div className="flex h-screen bg-[#0b1120] text-slate-300 overflow-hidden font-sans">
      
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 border-r border-slate-700/50 bg-[#0f172a]/80 backdrop-blur-xl flex flex-col z-20">
        <div className="p-6 border-b border-slate-700/50 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-600 flex items-center justify-center shadow-lg">
            <span className="text-blue-400 font-bold tracking-wider">STAS</span>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg tracking-tight leading-none">Internal</h2>
            <span className="text-xs text-blue-400 font-medium">Talent Acquisition</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar space-y-2">
          {visibleNav.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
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

        <div className="p-4 border-t border-slate-700/50">
          <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-3 mb-4">
             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Active Role</p>
             <p className="text-sm font-bold text-white truncate">{roleDisplay[role]}</p>
          </div>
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
            {visibleNav.find(i => i.path === location.pathname)?.name || 'Dashboard'}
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

      <SuryaHiringAi />
    </div>
  );
}
