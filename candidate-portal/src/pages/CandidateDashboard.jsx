import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import DescriptionIcon from '@mui/icons-material/Description';
import VideocamIcon from '@mui/icons-material/Videocam';
import LogoutIcon from '@mui/icons-material/Logout';

export default function CandidateDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('candidate_auth');
    navigate('/login');
  };

  const stages = [
    { id: 1, name: 'Application Received', status: 'completed', date: 'Jul 10, 2026' },
    { id: 2, name: 'Online Assessment', status: 'pending', date: 'Pending', action: 'Start Test', path: '/assessment' },
    { id: 3, name: 'Technical Interview', status: 'locked', date: '--' },
    { id: 4, name: 'HR Round', status: 'locked', date: '--' },
    { id: 5, name: 'Offer Rollout', status: 'locked', date: '--', path: '/offer' },
  ];

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-300 overflow-hidden font-sans">
      <header className="h-16 border-b border-slate-700/50 bg-[#0f172a]/80 backdrop-blur-md flex items-center justify-between px-8">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold tracking-wider text-xs">ST</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Candidate Portal</span>
        </div>
        <div className="flex items-center space-x-6">
          <span className="text-sm font-bold text-white">John Smith (SDE-2 Candidate)</span>
          <button onClick={handleLogout} className="text-slate-400 hover:text-white transition-colors">
            <LogoutIcon fontSize="small" />
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-8 pt-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome, John!</h1>
          <p className="text-slate-400">Track your application progress and upcoming actions below.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-white mb-4">Application Pipeline</h2>
            {stages.map((stage, idx) => (
              <motion.div 
                key={stage.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`glass-panel p-6 rounded-2xl border ${stage.status === 'completed' ? 'border-green-500/30' : stage.status === 'pending' ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-700/50 opacity-50'} flex items-center justify-between`}
              >
                <div className="flex items-center space-x-4">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stage.status === 'completed' ? 'bg-green-500/20 text-green-400' : stage.status === 'pending' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-500'}`}>
                     {stage.status === 'completed' ? <CheckCircleIcon /> : <span className="font-bold">{stage.id}</span>}
                   </div>
                   <div>
                     <h3 className={`font-bold ${stage.status === 'locked' ? 'text-slate-500' : 'text-white'}`}>{stage.name}</h3>
                     <p className="text-xs text-slate-400">{stage.date}</p>
                   </div>
                </div>
                {stage.status === 'pending' && stage.action && (
                  <button onClick={() => navigate(stage.path)} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center">
                    <PlayCircleFilledWhiteIcon className="mr-2" fontSize="small" /> {stage.action}
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
             <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
                <h3 className="font-bold text-white mb-4">Your Profile</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Email</span>
                    <span className="text-white font-medium">john@example.com</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Role</span>
                    <span className="text-white font-medium">SDE-2</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Experience</span>
                    <span className="text-white font-medium">4 Years</span>
                  </div>
                </div>
                <button className="w-full mt-6 bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-lg transition-colors text-sm border border-slate-600">
                  Update Profile Details
                </button>
             </div>

             <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
                <h3 className="font-bold text-white mb-4 flex items-center"><DescriptionIcon className="mr-2 text-slate-400" fontSize="small" /> Documents</h3>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 flex justify-between items-center text-sm">
                  <span className="text-slate-300">Resume_JohnSmith.pdf</span>
                  <span className="text-green-400 font-bold">Uploaded</span>
                </div>
                <button className="w-full mt-4 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg transition-colors text-sm border border-slate-600 border-dashed">
                  Upload Cover Letter
                </button>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
