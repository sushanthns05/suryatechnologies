import React from 'react';
import { motion } from 'framer-motion';
import DoneAllIcon from '@mui/icons-material/DoneAll';

export default function HrInterview() {
  const hrQuestions = [
    "Why do you want to join Surya Technologies?",
    "Describe a time you resolved a major conflict at work.",
    "How do you handle rapid changes in project requirements?",
    "Where do you see your career in 5 years?",
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Round 3: HR & Executive Evaluation</h1>
          <p className="text-slate-400">Behavioral assessment, cultural fit, and final compensation sign-off.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
            <h2 className="text-xl font-bold text-white mb-4">Candidate Profile</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-700/50 pb-2">
                <span className="text-slate-400">Name</span>
                <span className="text-white font-medium">Sarah Connor</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/50 pb-2">
                <span className="text-slate-400">Role</span>
                <span className="text-white font-medium">Lead DevOps Engineer</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/50 pb-2">
                <span className="text-slate-400">Round 1 (Code)</span>
                <span className="text-green-400 font-bold">92/100</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-slate-400">Round 2 (Tech)</span>
                <span className="text-green-400 font-bold">4.8 / 5.0 (Passed)</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
            <h2 className="text-xl font-bold text-white mb-4">Behavioral Assessment Guide</h2>
            <ul className="space-y-4">
              {hrQuestions.map((q, i) => (
                <li key={i} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700 text-sm text-slate-300">
                  <span className="font-bold text-blue-400 mr-2">Q{i+1}.</span> {q}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-6">Final HR Evaluation</h2>
          
          <div className="space-y-6 flex-1">
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Cultural Fit Rating</label>
              <select className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm">
                <option>Select Rating...</option>
                <option>Exceptional Fit</option>
                <option>Good Fit</option>
                <option>Neutral</option>
                <option>Poor Fit</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Expected Compensation (INR)</label>
              <input type="text" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm" placeholder="e.g. 50,00,000" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">HR Remarks & Executive Summary</label>
              <textarea className="w-full h-32 bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm" placeholder="Candidate exhibits strong leadership traits..."></textarea>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-700 flex justify-between space-x-4">
             <button className="flex-1 bg-red-500/10 hover:bg-red-500 border border-red-500/30 text-red-400 hover:text-white font-bold py-3 rounded-xl transition-colors">
               Reject Candidate
             </button>
             <button className="flex-1 bg-yellow-500/10 hover:bg-yellow-500 border border-yellow-500/30 text-yellow-400 hover:text-white font-bold py-3 rounded-xl transition-colors">
               Put on Hold
             </button>
             <button className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-green-500/20 flex justify-center items-center">
               <DoneAllIcon className="mr-2" /> Approve Hiring
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
