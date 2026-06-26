import React from 'react';
import { motion } from 'framer-motion';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import SpaIcon from '@mui/icons-material/Spa';

export default function WellnessCenter() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Wellness Center</h1>
        <p className="text-slate-400">Your health and well-being is a priority at Surya Technologies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col items-center text-center hover:border-pink-500/50 transition-colors">
          <div className="w-16 h-16 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center mb-4">
            <FavoriteIcon fontSize="large" />
          </div>
          <h3 className="font-bold text-white text-lg mb-2">Health Insurance</h3>
          <p className="text-sm text-slate-400 mb-4">View your premium corporate health insurance policy details and submit claims.</p>
          <button className="mt-auto px-4 py-2 border border-pink-500/30 text-pink-400 rounded-lg text-sm hover:bg-pink-500/10 transition-colors">View Policy</button>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col items-center text-center hover:border-blue-500/50 transition-colors">
          <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
            <FitnessCenterIcon fontSize="large" />
          </div>
          <h3 className="font-bold text-white text-lg mb-2">Corporate Gym Pass</h3>
          <p className="text-sm text-slate-400 mb-4">Access our on-site gyms or partner fitness centers globally. Valid across 500+ locations.</p>
          <button className="mt-auto px-4 py-2 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-500/10 transition-colors">Access Barcode</button>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col items-center text-center hover:border-green-500/50 transition-colors">
          <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-4">
            <SpaIcon fontSize="large" />
          </div>
          <h3 className="font-bold text-white text-lg mb-2">Mental Health Support</h3>
          <p className="text-sm text-slate-400 mb-4">Confidential counseling sessions and meditation app subscriptions provided by Surya.</p>
          <button className="mt-auto px-4 py-2 border border-green-500/30 text-green-400 rounded-lg text-sm hover:bg-green-500/10 transition-colors">Book Session</button>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 bg-gradient-to-r from-slate-900 to-slate-800">
        <h2 className="text-2xl font-bold text-white mb-4">Upcoming Wellness Events</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
            <div>
              <h4 className="font-bold text-white">Yoga Workshop</h4>
              <p className="text-sm text-slate-400">Join our guided session to destress. (Remote link available)</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-400">Tomorrow</p>
              <p className="text-sm text-slate-500">10:00 AM</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
            <div>
              <h4 className="font-bold text-white">Ergonomics Webinar</h4>
              <p className="text-sm text-slate-400">Optimize your work-from-home setup for better posture.</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-400">Friday</p>
              <p className="text-sm text-slate-500">2:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
