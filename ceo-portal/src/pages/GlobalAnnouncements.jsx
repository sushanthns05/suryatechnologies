import React from 'react';
import { motion } from 'framer-motion';
import CampaignIcon from '@mui/icons-material/Campaign';

export default function GlobalAnnouncements() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Global Announcements</h1>
          <p className="text-slate-400">Broadcast messages directly to all Employee and Manager portals.</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Broadcast Subject</label>
            <input type="text" className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500" placeholder="e.g., Q3 Town Hall Meeting" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Message Body</label>
            <textarea className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 h-40" placeholder="Type your company-wide message here..."></textarea>
          </div>
          <div className="flex justify-between items-center pt-4">
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <input type="checkbox" id="urgent" className="rounded bg-slate-800 border-slate-600 text-purple-500 focus:ring-purple-500" />
              <label htmlFor="urgent">Mark as High Priority (Sends Push Notification)</label>
            </div>
            <button type="button" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-purple-500/20 flex items-center">
              <CampaignIcon className="mr-2" /> Broadcast Globally
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
