import React from 'react';
import { motion } from 'framer-motion';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarsIcon from '@mui/icons-material/Stars';

export default function PromotionRecommendations() {
  const candidates = [
    { name: 'Aarav Sharma', current: 'Software Engineer II', target: 'Senior Engineer', readiness: 95, timeInRole: '2.5 years' },
    { name: 'Sneha Patel', current: 'UX Designer', target: 'Lead Designer', readiness: 80, timeInRole: '3 years' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Promotion Recommendations</h1>
        <p className="text-slate-400">Review AI-driven promotion readiness scores and submit proposals to HR.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {candidates.map((candidate, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col md:flex-row items-start md:items-center justify-between hover:border-blue-500/50 transition-colors">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <div className="w-16 h-16 rounded-full bg-slate-800 border-4 border-[#0b1120] flex items-center justify-center shadow-lg relative">
                <StarsIcon className="absolute -bottom-2 -right-2 text-yellow-400 bg-[#0b1120] rounded-full" />
                <span className="text-xl font-bold text-slate-300">{candidate.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{candidate.name}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm text-slate-400">{candidate.current}</span>
                  <TrendingUpIcon fontSize="small" className="text-green-400" />
                  <span className="text-sm font-bold text-green-400">{candidate.target}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Time in current role: {candidate.timeInRole}</p>
              </div>
            </div>

            <div className="flex items-center space-x-8 w-full md:w-auto">
              <div className="text-center">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">AI Readiness Score</p>
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {candidate.readiness}%
                </div>
              </div>
              <button className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-lg">
                Submit Business Case
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
