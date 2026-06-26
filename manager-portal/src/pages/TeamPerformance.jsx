import React from 'react';
import { motion } from 'framer-motion';

export default function TeamPerformance() {
  const team = [
    { name: 'Aarav Sharma', role: 'Frontend Engineer', score: 94, trend: '+2', status: 'Excellent' },
    { name: 'Sneha Patel', role: 'UX Designer', score: 88, trend: '+1', status: 'Good' },
    { name: 'Rohan Gupta', role: 'Backend Engineer', score: 72, trend: '-5', status: 'Needs Improvement' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Team Performance Center</h1>
        <p className="text-slate-400">Track and manage your direct reports' KPIs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white">{member.name}</h3>
                  <p className="text-xs text-slate-400">{member.role}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Performance Score</span>
                <span className="font-bold text-white">{member.score}/100</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className={`h-2 rounded-full ${member.score >= 90 ? 'bg-green-500' : member.score >= 80 ? 'bg-blue-500' : 'bg-yellow-500'}`} style={{ width: `${member.score}%` }}></div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
              <span className={`text-xs px-2 py-1 rounded font-bold ${member.score >= 90 ? 'bg-green-500/20 text-green-400' : member.score >= 80 ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {member.status}
              </span>
              <button className="text-sm text-blue-400 hover:text-blue-300">View Detailed KPI</button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
