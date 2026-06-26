import React from 'react';
import { motion } from 'framer-motion';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';

export default function Gamification() {
  const badges = [
    { title: "Bug Hunter", desc: "Resolved 50+ critical bugs", icon: <StarIcon fontSize="large" />, color: "text-yellow-400", bg: "bg-yellow-400/20", border: "border-yellow-400/30" },
    { title: "Streak Master", desc: "30 days perfect attendance", icon: <LocalFireDepartmentIcon fontSize="large" />, color: "text-orange-400", bg: "bg-orange-400/20", border: "border-orange-400/30" },
    { title: "Top Scholar", desc: "Completed 5 learning tracks", icon: <MilitaryTechIcon fontSize="large" />, color: "text-purple-400", bg: "bg-purple-400/20", border: "border-purple-400/30" },
  ];

  const leaderboard = [
    { rank: 1, name: "Aarav Sharma", score: 14500, dept: "Engineering", current: false },
    { rank: 2, name: "Sneha Patel", score: 13200, dept: "Design", current: false },
    { rank: 3, name: "Sushanth N S", score: 12850, dept: "Executive", current: true },
    { rank: 4, name: "Rajesh Kumar", score: 11000, dept: "Management", current: false },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Gamification & Achievements</h1>
          <p className="text-slate-400">Track your standing and unlock exclusive corporate perks.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Total Score</p>
          <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">12,850 XP</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center">
            <EmojiEventsIcon className="mr-2 text-yellow-400" /> My Badges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {badges.map((b, i) => (
              <motion.div whileHover={{ scale: 1.05 }} key={i} className={`glass-panel p-6 rounded-2xl border ${b.border} flex flex-col items-center text-center`}>
                <div className={`w-16 h-16 rounded-full ${b.bg} ${b.color} flex items-center justify-center mb-4`}>
                  {b.icon}
                </div>
                <h3 className="font-bold text-white">{b.title}</h3>
                <p className="text-xs text-slate-400 mt-2">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-6">Global Leaderboard</h2>
          <div className="space-y-2">
            {leaderboard.map(user => (
              <div key={user.rank} className={`flex items-center justify-between p-4 rounded-xl border ${user.current ? 'bg-blue-600/20 border-blue-500/50' : 'bg-slate-800/30 border-slate-700/30'}`}>
                <div className="flex items-center space-x-4">
                  <span className={`font-bold ${user.rank <= 3 ? 'text-yellow-400 text-lg' : 'text-slate-500'}`}>#{user.rank}</span>
                  <div>
                    <p className={`font-bold ${user.current ? 'text-blue-400' : 'text-slate-200'}`}>{user.name} {user.current && '(You)'}</p>
                    <p className="text-xs text-slate-400">{user.dept}</p>
                  </div>
                </div>
                <span className="font-mono font-bold text-slate-300">{user.score} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
