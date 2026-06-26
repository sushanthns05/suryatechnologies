import React from 'react';
import { motion } from 'framer-motion';
import EventIcon from '@mui/icons-material/Event';
import VideocamIcon from '@mui/icons-material/Videocam';

export default function MeetingManagement() {
  const meetings = [
    { title: 'Weekly Dept Sync', time: '10:00 AM - 11:00 AM', type: 'Virtual', attendees: 12 },
    { title: 'Performance Review: Aarav', time: '1:00 PM - 1:45 PM', type: '1-on-1', attendees: 2 },
    { title: 'Surya OS Roadmap Planning', time: '3:00 PM - 4:30 PM', type: 'Hybrid', attendees: 8 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Meeting Management</h1>
          <p className="text-slate-400">Schedule, organize, and track team syncs and 1-on-1s.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center">
          <EventIcon className="mr-2" fontSize="small" /> New Meeting
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-6">Today's Schedule</h2>
          <div className="space-y-4">
            {meetings.map((meeting, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                    <VideocamIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{meeting.title}</h3>
                    <p className="text-sm text-slate-400">{meeting.time} • {meeting.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-xs font-medium bg-slate-700 text-slate-300 px-3 py-1 rounded-full">{meeting.attendees} Attendees</span>
                  <button className="px-4 py-2 bg-blue-600/20 text-blue-400 font-bold text-sm rounded border border-blue-500/30 hover:bg-blue-600/30 transition-colors">Join Call</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <h2 className="text-xl font-bold text-white mb-6">Calendar Widget</h2>
          {/* Simulated mini calendar */}
          <div className="grid grid-cols-7 gap-2 text-center text-sm mb-4 text-slate-500">
            <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-sm text-slate-300">
            {Array.from({length: 31}).map((_, i) => (
              <div key={i} className={`p-2 rounded-lg ${i === 14 ? 'bg-blue-600 text-white font-bold shadow-lg' : 'hover:bg-slate-800 cursor-pointer'}`}>
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
