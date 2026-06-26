import React from 'react';
import { motion } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function PromotionHiring() {
  const requests = [
    { type: 'Executive Hire', role: 'VP of Engineering', candidate: 'External (Google)', comp: '$450k + Equity', status: 'Pending Approval' },
    { type: 'Promotion', role: 'Director of AI', candidate: 'Sneha Patel', comp: '$320k Base', status: 'Pending Approval' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Promotion & Hiring System</h1>
        <p className="text-slate-400">Final executive sign-off for VP-level hires and Director promotions.</p>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Request Type</th>
              <th className="px-6 py-4">Target Role</th>
              <th className="px-6 py-4">Candidate</th>
              <th className="px-6 py-4">Proposed Comp</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${req.type === 'Promotion' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {req.type}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-white">{req.role}</td>
                <td className="px-6 py-4 text-slate-300">{req.candidate}</td>
                <td className="px-6 py-4">{req.comp}</td>
                <td className="px-6 py-4 flex space-x-2">
                  <button className="text-green-400 hover:text-green-300 transition-colors"><CheckCircleIcon /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
