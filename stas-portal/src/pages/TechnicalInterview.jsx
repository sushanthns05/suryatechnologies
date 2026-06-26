import React from 'react';
import { motion } from 'framer-motion';
import VideocamIcon from '@mui/icons-material/Videocam';
import EditIcon from '@mui/icons-material/Edit';

export default function TechnicalInterview() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[calc(100vh-120px)] flex flex-col pb-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Round 2: Technical Interview</h1>
          <p className="text-slate-400">Live technical evaluation for John Smith (SDE-2).</p>
        </div>
        <button className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-lg transition-colors">
          End Interview
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        
        {/* Main Video/Whiteboard Area */}
        <div className="lg:col-span-2 flex flex-col space-y-6">
          <div className="h-1/2 glass-panel rounded-2xl border border-slate-700/50 flex flex-col overflow-hidden relative">
             <div className="absolute top-4 left-4 bg-black/50 px-3 py-1 rounded text-white text-xs font-bold z-10 flex items-center">
               <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></span> LIVE
             </div>
             <div className="flex-1 bg-slate-900 flex">
                <div className="w-1/2 border-r border-slate-800 flex items-center justify-center relative">
                   <div className="text-center text-slate-500">
                     <VideocamIcon style={{ fontSize: 40 }} className="mb-2" />
                     <p>Candidate Stream</p>
                   </div>
                   <div className="absolute bottom-4 left-4 text-white text-xs font-bold drop-shadow-md">John Smith</div>
                </div>
                <div className="w-1/2 flex items-center justify-center relative">
                   <div className="text-center text-slate-500">
                     <VideocamIcon style={{ fontSize: 40 }} className="mb-2" />
                     <p>Interviewer Stream</p>
                   </div>
                   <div className="absolute bottom-4 left-4 text-white text-xs font-bold drop-shadow-md">You</div>
                </div>
             </div>
          </div>

          <div className="h-1/2 glass-panel rounded-2xl border border-slate-700/50 flex flex-col overflow-hidden">
            <div className="p-3 bg-slate-800/50 border-b border-slate-700 flex justify-between items-center text-sm font-bold text-slate-300">
              <span className="flex items-center"><EditIcon fontSize="small" className="mr-2" /> Shared Whiteboard / Code</span>
              <span className="text-blue-400">C++</span>
            </div>
            <div className="flex-1 bg-[#1e1e1e] p-4 font-mono text-sm text-green-400 overflow-y-auto">
              <p>// Candidate is typing...</p>
              <p>class DistributedRateLimiter {'{'}</p>
              <p className="ml-4">private:</p>
              <p className="ml-8">int capacity;</p>
              <p className="ml-8">int window_size;</p>
              <p>{'}'};</p>
            </div>
          </div>
        </div>

        {/* Evaluation Panel */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 overflow-y-auto custom-scrollbar flex flex-col space-y-6">
          <h2 className="text-xl font-bold text-white">Evaluation Form</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Data Structures & Algorithms</label>
              <input type="range" min="1" max="5" className="w-full accent-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">System Design (OS, DBMS)</label>
              <input type="range" min="1" max="5" className="w-full accent-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Project Deep Dive</label>
              <input type="range" min="1" max="5" className="w-full accent-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Problem Solving</label>
              <input type="range" min="1" max="5" className="w-full accent-blue-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Interviewer Notes</label>
            <textarea className="w-full h-32 bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 text-sm" placeholder="Candidate showed strong understanding of distributed systems but struggled with exact syntax..."></textarea>
          </div>

          <div className="pt-4 border-t border-slate-700">
             <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg">
               Submit Evaluation
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
