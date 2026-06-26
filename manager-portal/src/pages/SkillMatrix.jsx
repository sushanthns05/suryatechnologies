import React from 'react';
import { motion } from 'framer-motion';

export default function SkillMatrix() {
  const skills = ['React', 'Node.js', 'System Design', 'UI/UX', 'Cloud (AWS/GCP)', 'Management'];
  const team = [
    { name: 'Aarav Sharma', levels: [5, 3, 2, 4, 2, 1] },
    { name: 'Sneha Patel', levels: [2, 1, 2, 5, 1, 3] },
    { name: 'Rohan Gupta', levels: [1, 5, 4, 1, 4, 2] },
  ];

  const getColor = (level) => {
    switch(level) {
      case 5: return 'bg-blue-500'; // Expert
      case 4: return 'bg-blue-400'; // Advanced
      case 3: return 'bg-blue-300'; // Intermediate
      case 2: return 'bg-slate-500'; // Novice
      case 1: return 'bg-slate-700'; // Beginner
      default: return 'bg-slate-800';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Team Skill Matrix</h1>
        <p className="text-slate-400">Identify capability gaps and assign training effectively.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              <th className="p-4 text-white font-bold bg-slate-800/50 rounded-tl-xl w-48">Employee</th>
              {skills.map(skill => (
                <th key={skill} className="p-4 text-slate-300 font-bold bg-slate-800/50 text-center">{skill}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {team.map(member => (
              <tr key={member.name} className="border-t border-slate-700/50">
                <td className="p-4 font-medium text-white">{member.name}</td>
                {member.levels.map((level, i) => (
                  <td key={i} className="p-4">
                    <div className="flex justify-center">
                      <div className={`w-8 h-8 rounded-md ${getColor(level)} flex items-center justify-center text-xs font-bold text-white shadow-sm border border-white/10`} title={`Level ${level}`}>
                        {level}
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex space-x-6 text-sm text-slate-400">
        <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-blue-500 rounded"></div><span>5: Expert</span></div>
        <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-blue-400 rounded"></div><span>4: Advanced</span></div>
        <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-blue-300 rounded"></div><span>3: Intermediate</span></div>
        <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-slate-500 rounded"></div><span>2: Novice</span></div>
        <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-slate-700 rounded"></div><span>1: Beginner</span></div>
      </div>
    </motion.div>
  );
}
