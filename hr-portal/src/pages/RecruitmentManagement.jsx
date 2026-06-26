import React from 'react';
import { motion } from 'framer-motion';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import FilterListIcon from '@mui/icons-material/FilterList';

export default function RecruitmentManagement() {
  const candidates = [
    { name: 'Sarah Connor', role: 'Lead DevOps Engineer', stage: 'Application Received', score: '--' },
    { name: 'John Smith', role: 'Frontend Developer', stage: 'Coding Round', score: '85/100' },
    { name: 'Emily Chen', role: 'AI Researcher', stage: 'Technical Interview', score: '92/100' },
    { name: 'David Kim', role: 'Product Manager', stage: 'Offer Released', score: '90/100' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Recruitment Hub</h1>
          <p className="text-slate-400">Track applicants through the Surya Talent Acquisition System pipeline.</p>
        </div>
        <button className="bg-slate-800 border border-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors">
          <FilterListIcon className="mr-2" fontSize="small" /> Filter Candidates
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {/* Pipeline stages */}
         {['Applications', 'Coding Round', 'Interviews', 'Offers'].map((stage, i) => (
           <div key={i} className="glass-panel p-6 rounded-2xl border border-blue-500/30 bg-blue-500/5">
             <p className="text-slate-400 text-sm mb-1">{stage}</p>
             <p className="text-3xl font-bold text-white">{Math.floor(Math.random() * 50) + 5}</p>
           </div>
         ))}
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Candidate</th>
              <th className="px-6 py-4">Applied Role</th>
              <th className="px-6 py-4">Pipeline Stage</th>
              <th className="px-6 py-4">Coding Score</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((cand, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{cand.name}</td>
                <td className="px-6 py-4">{cand.role}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded text-xs font-bold bg-blue-500/20 text-blue-400">
                    {cand.stage}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono">{cand.score}</td>
                <td className="px-6 py-4 flex justify-end space-x-2">
                  <button className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded transition-colors" title="View Profile">
                    <AssignmentIndIcon fontSize="small" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
