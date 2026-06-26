import React from 'react';
import { motion } from 'framer-motion';
import TimelineIcon from '@mui/icons-material/Timeline';
import AccountTreeIcon from '@mui/icons-material/AccountTree';

export default function ProjectCommand() {
  const projects = [
    { name: 'Surya OS v2.0 - Core Modules', progress: 75, status: 'On Track', date: 'Jul 15, 2026', owner: 'Aarav Sharma' },
    { name: 'Cloud Sync Architecture Rewrite', progress: 30, status: 'At Risk', date: 'Aug 01, 2026', owner: 'Rohan Gupta' },
    { name: 'Chat AI LLM Integration', progress: 90, status: 'Completed', date: 'Jun 20, 2026', owner: 'Sneha Patel' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Project Command Center</h1>
          <p className="text-slate-400">High-level oversight of active department initiatives.</p>
        </div>
        <div className="flex space-x-2">
          <button className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-lg flex items-center"><AccountTreeIcon fontSize="small" className="mr-2" /> Kanban View</button>
          <button className="bg-slate-800 text-slate-300 border border-slate-700 px-4 py-2 rounded-lg flex items-center"><TimelineIcon fontSize="small" className="mr-2" /> Gantt View</button>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4 rounded-tl-lg">Project Initiative</th>
              <th className="px-6 py-4">Progress</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Target Date</th>
              <th className="px-6 py-4 rounded-tr-lg">Lead Owner</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((proj, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{proj.name}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-slate-800 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${proj.progress >= 90 ? 'bg-green-500' : proj.progress >= 50 ? 'bg-blue-500' : 'bg-red-500'}`} style={{ width: `${proj.progress}%` }}></div>
                    </div>
                    <span className="text-xs">{proj.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${proj.status === 'On Track' ? 'bg-blue-500/20 text-blue-400' : proj.status === 'At Risk' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                    {proj.status}
                  </span>
                </td>
                <td className="px-6 py-4">{proj.date}</td>
                <td className="px-6 py-4 text-slate-300">{proj.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
