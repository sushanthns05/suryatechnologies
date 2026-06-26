import React from 'react';
import { motion } from 'framer-motion';
import StarIcon from '@mui/icons-material/Star';

export default function PerformanceManagement() {
  const appraisals = [
    { name: 'Arjun Patel', role: 'Principal Engineer', rating: 'Exceeds Expectations (4.8)', promotion: 'Recommended', status: 'Completed' },
    { name: 'Sneha Rao', role: 'VP Sales Asia', rating: 'Outstanding (5.0)', promotion: 'Not Applicable', status: 'Completed' },
    { name: 'Rahul Sharma', role: 'Campaign Manager', rating: 'Meets Expectations (3.5)', promotion: 'Not Recommended', status: 'Pending Review' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Performance & Appraisals</h1>
          <p className="text-slate-400">Track employee ratings, manager feedback, and promotion cycles.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-green-500/30">
          <p className="text-slate-400 text-sm mb-1">High Performers (4.0+)</p>
          <p className="text-3xl font-bold text-green-400">3,450</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-blue-500/30">
          <p className="text-slate-400 text-sm mb-1">Average Org Rating</p>
          <p className="text-3xl font-bold text-blue-400">4.1 / 5.0</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-purple-500/30">
          <p className="text-slate-400 text-sm mb-1">Promotion Candidates</p>
          <p className="text-3xl font-bold text-purple-400">412</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Rating</th>
              <th className="px-6 py-4">Promotion</th>
              <th className="px-6 py-4">Review Status</th>
            </tr>
          </thead>
          <tbody>
            {appraisals.map((app, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{app.name}</td>
                <td className="px-6 py-4">{app.role}</td>
                <td className="px-6 py-4 flex items-center space-x-1">
                  <StarIcon fontSize="small" className="text-yellow-500" />
                  <span className="font-bold text-white">{app.rating}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${app.promotion === 'Recommended' ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-700 text-slate-300'}`}>
                    {app.promotion}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-300">{app.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
