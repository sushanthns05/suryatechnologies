import React from 'react';
import { motion } from 'framer-motion';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

export default function EmployeeWelfare() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Employee Welfare & Benefits</h1>
          <p className="text-slate-400">Manage health programs, wellness initiatives, and employee support services.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-8 rounded-2xl border border-red-500/30 flex flex-col items-center text-center">
          <div className="p-4 bg-red-500/20 rounded-full mb-4">
            <LocalHospitalIcon className="text-red-400" fontSize="large" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Premium Health Cover</h3>
          <p className="text-sm text-slate-400 mb-4">Comprehensive medical, dental, and vision insurance for employees and families.</p>
          <button className="text-red-400 font-bold hover:text-red-300 transition-colors">Manage Policy</button>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-blue-500/30 flex flex-col items-center text-center">
          <div className="p-4 bg-blue-500/20 rounded-full mb-4">
            <FavoriteIcon className="text-blue-400" fontSize="large" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Mental Health Support</h3>
          <p className="text-sm text-slate-400 mb-4">24/7 confidential counseling services and mental wellness app subscriptions.</p>
          <button className="text-blue-400 font-bold hover:text-blue-300 transition-colors">View Utilization</button>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-green-500/30 flex flex-col items-center text-center">
          <div className="p-4 bg-green-500/20 rounded-full mb-4">
            <FitnessCenterIcon className="text-green-400" fontSize="large" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Fitness Subsidy</h3>
          <p className="text-sm text-slate-400 mb-4">$100 monthly allowance for gym memberships, yoga classes, or fitness equipment.</p>
          <button className="text-green-400 font-bold hover:text-green-300 transition-colors">Review Claims</button>
        </div>
      </div>
    </motion.div>
  );
}
