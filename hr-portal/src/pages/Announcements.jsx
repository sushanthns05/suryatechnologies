import React from 'react';
import { motion } from 'framer-motion';
import CampaignIcon from '@mui/icons-material/Campaign';

export default function Announcements() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Global Announcements</h1>
          <p className="text-slate-400">Broadcast HR updates, holidays, and news to the company.</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Announcement Subject</label>
            <input type="text" className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="e.g., Annual Wellness Week 2026" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Message Body</label>
            <textarea className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 h-40" placeholder="Type your company-wide message here..."></textarea>
          </div>
          <div className="flex justify-between items-center pt-4">
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <input type="checkbox" id="urgent" className="rounded bg-slate-800 border-slate-600 text-blue-500 focus:ring-blue-500" />
              <label htmlFor="urgent">Send Push Notification to all Employees</label>
            </div>
            <button type="button" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center">
              <CampaignIcon className="mr-2" /> Broadcast Announcement
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
