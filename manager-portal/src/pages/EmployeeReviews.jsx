import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function EmployeeReviews() {
  const [selectedEmp, setSelectedEmp] = useState('Aarav Sharma');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Performance Reviews</h1>
        <p className="text-slate-400">Conduct and submit quarterly performance evaluations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-4 rounded-xl border border-slate-700/50">
          <h3 className="font-bold text-white mb-4 px-2">Direct Reports</h3>
          <div className="space-y-2">
            {['Aarav Sharma', 'Sneha Patel', 'Rohan Gupta'].map(emp => (
              <button 
                key={emp}
                onClick={() => setSelectedEmp(emp)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${selectedEmp === emp ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800'}`}
              >
                {emp}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 glass-panel p-8 rounded-xl border border-slate-700/50">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-700/50">
            <h2 className="text-2xl font-bold text-white">Q2 Evaluation: {selectedEmp}</h2>
            <button className="text-sm bg-purple-600/20 text-purple-400 border border-purple-500/30 px-4 py-2 rounded-lg hover:bg-purple-600/30 transition-colors">
              Auto-Draft with AI
            </button>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Key Achievements</label>
              <textarea className="w-full h-32 bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white focus:border-blue-500 focus:outline-none placeholder-slate-500" placeholder="List major projects and successes..."></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Areas for Improvement</label>
              <textarea className="w-full h-32 bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white focus:border-blue-500 focus:outline-none placeholder-slate-500" placeholder="Identify skill gaps and constructive feedback..."></textarea>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Overall Rating</label>
                <select className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-3 text-white focus:border-blue-500 focus:outline-none">
                  <option>Exceeds Expectations</option>
                  <option>Meets Expectations</option>
                  <option>Needs Improvement</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end space-x-4">
              <button type="button" className="px-6 py-2 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors">Save Draft</button>
              <button type="submit" className="px-6 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors">Submit to HR</button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
