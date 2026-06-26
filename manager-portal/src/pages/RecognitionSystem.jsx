import React, { useState } from 'react';
import { motion } from 'framer-motion';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

export default function RecognitionSystem() {
  const [selectedBadge, setSelectedBadge] = useState(null);

  const badges = [
    { id: 1, title: 'Spot Award', icon: <WorkspacePremiumIcon fontSize="large" />, xp: 500, theme: { border: 'border-blue-500', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.3)]', bg: 'bg-blue-500/10', iconBg: 'bg-blue-500/20', text: 'text-blue-400' } },
    { id: 2, title: 'Innovation Champion', icon: <EmojiEventsIcon fontSize="large" />, xp: 1000, theme: { border: 'border-purple-500', glow: 'shadow-[0_0_15px_rgba(168,85,247,0.3)]', bg: 'bg-purple-500/10', iconBg: 'bg-purple-500/20', text: 'text-purple-400' } },
    { id: 3, title: 'Extra Mile', icon: <CardGiftcardIcon fontSize="large" />, xp: 250, theme: { border: 'border-green-500', glow: 'shadow-[0_0_15px_rgba(34,197,94,0.3)]', bg: 'bg-green-500/10', iconBg: 'bg-green-500/20', text: 'text-green-400' } },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Employee Recognition</h1>
        <p className="text-slate-400">Award badges and XP points to boost team morale and gamification stats.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Select an Award</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {badges.map(badge => (
              <div 
                key={badge.id}
                onClick={() => setSelectedBadge(badge.id)}
                className={`glass-panel p-6 rounded-2xl border cursor-pointer transition-all flex flex-col items-center text-center ${selectedBadge === badge.id ? `${badge.theme.border} ${badge.theme.glow} ${badge.theme.bg}` : 'border-slate-700/50 hover:bg-slate-800/50'}`}
              >
                <div className={`w-16 h-16 rounded-full ${badge.theme.iconBg} ${badge.theme.text} flex items-center justify-center mb-4`}>
                  {badge.icon}
                </div>
                <h3 className="font-bold text-white">{badge.title}</h3>
                <p className="text-sm text-slate-400 mt-1">+{badge.xp} XP</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-6">Issue Award</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Select Employee</label>
              <select className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-3 text-white focus:border-blue-500 focus:outline-none">
                <option>Aarav Sharma</option>
                <option>Sneha Patel</option>
                <option>Rohan Gupta</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Personalized Message</label>
              <textarea className="w-full h-32 bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white focus:border-blue-500 focus:outline-none placeholder-slate-500" placeholder="Thank you for your outstanding contribution on..."></textarea>
            </div>
            <button disabled={!selectedBadge} className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg">
              Send Recognition Badge
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
