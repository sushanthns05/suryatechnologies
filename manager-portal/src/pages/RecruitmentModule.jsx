import React from 'react';
import { motion } from 'framer-motion';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DescriptionIcon from '@mui/icons-material/Description';

export default function RecruitmentModule() {
  const reqs = [
    { title: 'Senior Cloud Engineer', dept: 'Engineering', status: 'Sourcing', applicants: 45 },
    { title: 'UX Designer', dept: 'Design', status: 'Interviewing', applicants: 120 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Recruitment Pipeline</h1>
          <p className="text-slate-400">Manage open requisitions and track candidate interviews.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center">
          <PersonAddIcon className="mr-2" fontSize="small" /> New Requisition
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reqs.map((req, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{req.dept}</span>
                <h3 className="text-xl font-bold text-white mt-1">{req.title}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${req.status === 'Sourcing' ? 'bg-purple-500/20 text-purple-400' : 'bg-orange-500/20 text-orange-400'}`}>
                {req.status}
              </span>
            </div>
            
            <div className="flex items-center space-x-6 mt-6 pt-6 border-t border-slate-700/50">
              <div>
                <p className="text-xs text-slate-400 mb-1">Total Applicants</p>
                <p className="text-xl font-bold text-white">{req.applicants}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Time to Fill</p>
                <p className="text-xl font-bold text-white">14 Days</p>
              </div>
              <div className="flex-1 flex justify-end">
                <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2 px-4 rounded border border-slate-600 transition-colors flex items-center">
                  <DescriptionIcon className="mr-2" fontSize="small" /> Review CVs
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
