import React from 'react';
import { motion } from 'framer-motion';
import ScienceIcon from '@mui/icons-material/Science';

export default function InnovationLab() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <ScienceIcon className="mr-3 text-purple-400" fontSize="large" />
            Innovation Lab (Skunkworks)
          </h1>
          <p className="text-slate-400">Highly classified R&D tracking for experimental future products.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="glass-panel p-8 rounded-2xl border border-purple-500/50 bg-gradient-to-r from-purple-900/20 to-black relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="px-3 py-1 bg-red-500/20 border border-red-500/50 text-red-400 font-bold text-xs rounded-full tracking-widest uppercase">
              Top Secret
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Project Quantum</h2>
          <p className="text-slate-400 max-w-2xl mb-6">
            Development of a dedicated neural processing unit (NPU) for next-generation Surya devices, capable of running massive LLMs completely offline with zero latency.
          </p>

          <div className="flex space-x-8 text-sm">
            <div>
              <p className="text-slate-500 mb-1">Budget Allocation</p>
              <p className="font-bold text-purple-400">$250M</p>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Lead Scientist</p>
              <p className="font-bold text-white">Dr. R. Venkat</p>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Target Prototype</p>
              <p className="font-bold text-white">Q1 2028</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
