import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SendIcon from '@mui/icons-material/Send';
import DescriptionIcon from '@mui/icons-material/Description';

export default function OfferGeneration() {
  const candidates = [
    { name: 'Sarah Connor', role: 'Lead DevOps Engineer', department: 'Engineering' },
    { name: 'John Smith', role: 'Frontend Developer', department: 'Product' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Offer Generation</h1>
          <p className="text-slate-400">Generate employee IDs, set compensation, and dispatch offers to candidates.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
            <h2 className="font-bold text-white">Pending Offer Approvals</h2>
          </div>
          <div className="divide-y divide-slate-700/50">
            {candidates.map((cand, i) => (
              <div key={i} className={`p-4 cursor-pointer transition-colors ${i === 0 ? 'bg-blue-500/10 border-l-2 border-blue-500' : 'hover:bg-slate-800/50 border-l-2 border-transparent'}`}>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-white">{cand.name}</h3>
                  <span className="text-xs font-mono text-green-400">Cleared R3</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">{cand.role}</span>
                  <span className="text-slate-500">{cand.department}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-6">Generate Offer for Sarah Connor</h2>
          
          <form className="space-y-6">
             <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">Employee ID</label>
                  <input type="text" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm font-mono text-blue-400" value="ST-8402" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">Joining Date</label>
                  <input type="date" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm" />
                </div>
             </div>

             <div>
               <label className="block text-sm font-bold text-slate-300 mb-2">Approved Compensation (INR)</label>
               <input type="text" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm font-mono text-green-400" value="65,00,000 / yr" readOnly />
             </div>
             
             <div>
               <label className="block text-sm font-bold text-slate-300 mb-2">Offer Letter Template</label>
               <select className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm">
                 <option>Standard STAS Tech Offer v2.1</option>
                 <option>Executive Offer v1.0</option>
                 <option>Internship Offer v3.0</option>
               </select>
             </div>

             <div className="flex space-x-4 pt-4">
               <button type="button" className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-colors border border-slate-600 flex justify-center items-center">
                 <DescriptionIcon className="mr-2" /> Preview PDF
               </button>
               <button type="button" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex justify-center items-center">
                 <SendIcon className="mr-2" /> Dispatch Offer
               </button>
             </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
