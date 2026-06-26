import React from 'react';
import { motion } from 'framer-motion';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import LockIcon from '@mui/icons-material/Lock';

export default function BoardMeetingCenter() {
  const documents = [
    { name: 'Q2 2026 Board Deck.pdf', size: '14.2 MB', date: 'Jul 10, 2026', type: 'Confidential' },
    { name: 'Annual Shareholder Report.pdf', size: '8.5 MB', date: 'Jun 15, 2026', type: 'Public' },
    { name: 'M&A Target Analysis (Project Phoenix).pdf', size: '22.1 MB', date: 'Jul 01, 2026', type: 'Highly Confidential' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Board Meeting Center</h1>
          <p className="text-slate-400">Secure document sharing and agenda planning for the Board of Directors.</p>
        </div>
        <button className="bg-red-600/20 text-red-400 border border-red-500/30 font-bold py-2 px-4 rounded-lg flex items-center">
          <LockIcon className="mr-2" fontSize="small" /> Lock Room
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-6">Secure Documents vault</h2>
          <div className="space-y-4">
            {documents.map((doc, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:bg-slate-800/80 transition-colors cursor-pointer">
                <div className="flex items-center space-x-4">
                  <PictureAsPdfIcon className="text-red-400" fontSize="large" />
                  <div>
                    <h3 className="font-bold text-white">{doc.name}</h3>
                    <p className="text-xs text-slate-400">{doc.size} • Uploaded {doc.date}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded text-xs font-bold ${doc.type.includes('Confidential') ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                  {doc.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-4">Next Board Sync</h2>
          <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl text-center">
            <p className="text-slate-400 text-sm mb-1">Date</p>
            <p className="text-2xl font-bold text-white">August 15, 2026</p>
            <p className="text-slate-400 text-sm mt-4 mb-1">Time</p>
            <p className="text-xl font-bold text-white">10:00 AM PST</p>
            <button className="mt-6 w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 rounded-lg transition-colors">
              Join Secure Call
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
