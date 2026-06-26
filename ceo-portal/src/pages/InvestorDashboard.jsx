import React from 'react';
import { motion } from 'framer-motion';

export default function InvestorDashboard() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Investor Dashboard</h1>
        <p className="text-slate-400">Shareholder metrics, valuation, and capital allocation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Current Valuation (Est)</p>
          <p className="text-3xl font-bold text-white">$4.2B</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Outstanding Shares</p>
          <p className="text-3xl font-bold text-white">50M</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Est. Share Price</p>
          <p className="text-3xl font-bold text-green-400">$84.00</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Next Funding Round</p>
          <p className="text-3xl font-bold text-purple-400">Series D</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
        <h2 className="text-xl font-bold text-white mb-4">Capital Allocation Strategy</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm text-slate-300 mb-1">
              <span>R&D (Innovation Lab)</span>
              <span>45%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2"><div className="h-2 rounded-full bg-blue-500" style={{ width: '45%' }}></div></div>
          </div>
          <div>
            <div className="flex justify-between text-sm text-slate-300 mb-1">
              <span>Sales & Marketing</span>
              <span>30%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2"><div className="h-2 rounded-full bg-purple-500" style={{ width: '30%' }}></div></div>
          </div>
          <div>
            <div className="flex justify-between text-sm text-slate-300 mb-1">
              <span>Operations & Infrastructure</span>
              <span>25%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2"><div className="h-2 rounded-full bg-green-500" style={{ width: '25%' }}></div></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
