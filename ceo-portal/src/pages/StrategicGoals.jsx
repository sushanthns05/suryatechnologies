import React from 'react';
import { motion } from 'framer-motion';
import FlagIcon from '@mui/icons-material/Flag';
import OutlinedFlagIcon from '@mui/icons-material/OutlinedFlag';

export default function StrategicGoals() {
  const goals = [
    { title: 'Achieve $2B Annual Revenue Run Rate', progress: 44, target: 'Q4 2026', owner: 'CFO' },
    { title: 'Launch Surya OS v2.0 Global Market', progress: 85, target: 'Q3 2026', owner: 'VP Engineering' },
    { title: 'Achieve Net-Zero Carbon Emissions', progress: 60, target: '2028', owner: 'Chief Sustainability Officer' },
    { title: 'Capture 15% Market Share in Enterprise Cloud', progress: 12, target: '2027', owner: 'VP Sales' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Strategic Goals & OKRs</h1>
        <p className="text-slate-400">Track high-level, multi-year objectives set by the Board of Directors.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {goals.map((goal, i) => (
          <div key={i} className="glass-panel p-8 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {goal.progress >= 50 ? <FlagIcon className="text-purple-400" fontSize="large" /> : <OutlinedFlagIcon className="text-slate-500" fontSize="large" />}
                <h3 className="text-xl font-bold text-white">{goal.title}</h3>
              </div>
            </div>
            
            <div className="flex justify-between items-center text-sm text-slate-400 mb-2 mt-6">
              <span>Progress to Goal</span>
              <span className="font-bold text-white">{goal.progress}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 mb-6">
              <div className={`h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500`} style={{ width: `${goal.progress}%` }}></div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
              <div className="text-sm">
                <span className="text-slate-500">Target Date: </span>
                <span className="font-bold text-slate-300">{goal.target}</span>
              </div>
              <div className="text-sm">
                <span className="text-slate-500">Owner: </span>
                <span className="font-bold text-slate-300">{goal.owner}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
