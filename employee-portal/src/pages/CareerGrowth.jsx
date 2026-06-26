import React from 'react';
import { motion } from 'framer-motion';
import TimelineIcon from '@mui/icons-material/Timeline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StarsIcon from '@mui/icons-material/Stars';

export default function CareerGrowth() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Career Roadmap</h1>
        <p className="text-slate-400">Map out your future at Surya Technologies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-8 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-8 flex items-center">
            <TimelineIcon className="mr-2 text-blue-400" /> Progression Path
          </h2>
          
          <div className="relative border-l-2 border-slate-700 ml-4 space-y-12">
            <div className="relative">
              <div className="absolute -left-[21px] bg-green-500 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#0b1120]">
                <StarsIcon className="text-white" fontSize="small" />
              </div>
              <div className="pl-10">
                <h3 className="font-bold text-white text-lg">Junior Developer</h3>
                <p className="text-sm text-slate-400">Achieved: Jan 2024</p>
                <div className="mt-2 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-sm text-slate-300">Successfully onboarded and completed 3 minor feature releases.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-[21px] bg-blue-500 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#0b1120] shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <span className="w-3 h-3 bg-white rounded-full"></span>
              </div>
              <div className="pl-10">
                <h3 className="font-bold text-white text-lg">Software Engineer II <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded ml-2">Current Role</span></h3>
                <p className="text-sm text-slate-400">Since: Jun 2025</p>
                <div className="mt-2 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-sm text-slate-300">Leading the UI rewrite for the internal portals.</p>
                </div>
              </div>
            </div>

            <div className="relative opacity-60">
              <div className="absolute -left-[21px] bg-slate-700 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#0b1120]">
                <span className="w-3 h-3 bg-slate-400 rounded-full"></span>
              </div>
              <div className="pl-10">
                <h3 className="font-bold text-white text-lg">Senior Engineer</h3>
                <p className="text-sm text-slate-400">Target: Q4 2026</p>
                <div className="mt-2 bg-slate-800/50 p-4 rounded-lg border border-slate-700 border-dashed">
                  <p className="text-sm text-slate-400">Requirements: Complete Advanced Architecture course & mentor 1 junior dev.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
            <h2 className="text-lg font-bold text-white mb-4">Next Review</h2>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
              <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">45</p>
              <p className="text-slate-400 text-sm">Days Remaining</p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-purple-900/40 to-blue-900/40 border-purple-500/30">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center">
              <TrendingUpIcon className="mr-2" /> Request Promotion
            </h2>
            <p className="text-sm text-slate-300 mb-4">Think you are ready for the next level? Submit your self-assessment portfolio to your manager.</p>
            <button className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 rounded-lg transition-colors">
              Start Assessment
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
