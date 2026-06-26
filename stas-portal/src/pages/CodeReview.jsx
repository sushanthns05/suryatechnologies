import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AssignmentIcon from '@mui/icons-material/Assignment';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

export default function CodeReview() {
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const candidates = [
    { id: 'ST-C492', name: 'John Smith', role: 'SDE-2', lang: 'C++', score: '85/100', time: '1h 45m', mem: '14.2 MB', status: 'Pending Review' },
    { id: 'ST-C493', name: 'Sarah Connor', role: 'SDE-2', lang: 'Python', score: '92/100', time: '45m', mem: '18.1 MB', status: 'Passed' },
    { id: 'ST-C494', name: 'Emily Chen', role: 'AI Researcher', lang: 'Python', score: '45/100', time: '2h 55m', mem: '22.5 MB', status: 'Failed' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Round 1: Code Assessment Review</h1>
          <p className="text-slate-400">Evaluate candidate submissions, check plagiarism, and review automated scores.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden lg:col-span-1">
           <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
             <h2 className="font-bold text-white">Recent Submissions</h2>
           </div>
           <div className="divide-y divide-slate-700/50">
             {candidates.map((cand) => (
               <div 
                 key={cand.id} 
                 onClick={() => setSelectedCandidate(cand)}
                 className={`p-4 cursor-pointer transition-colors ${selectedCandidate?.id === cand.id ? 'bg-blue-500/10 border-l-2 border-blue-500' : 'hover:bg-slate-800/50 border-l-2 border-transparent'}`}
               >
                 <div className="flex justify-between items-center mb-1">
                   <h3 className="font-bold text-white">{cand.name}</h3>
                   <span className="text-xs font-mono text-slate-500">{cand.id}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-slate-400">{cand.role}</span>
                   <span className={`font-bold ${cand.score.startsWith('9') || cand.score.startsWith('8') ? 'text-green-400' : 'text-red-400'}`}>{cand.score}</span>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 lg:col-span-2 flex flex-col">
          {selectedCandidate ? (
            <div className="space-y-6">
              <div className="flex justify-between items-start border-b border-slate-700/50 pb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedCandidate.name}</h2>
                  <p className="text-slate-400">{selectedCandidate.role} | {selectedCandidate.id}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-400">{selectedCandidate.score}</div>
                  <p className="text-xs text-slate-500">Auto-Evaluated Score</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                 <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                   <p className="text-xs text-slate-500 mb-1">Language Used</p>
                   <p className="font-bold text-white font-mono">{selectedCandidate.lang}</p>
                 </div>
                 <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                   <p className="text-xs text-slate-500 mb-1">Time Taken</p>
                   <p className="font-bold text-white font-mono">{selectedCandidate.time} / 3h</p>
                 </div>
                 <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                   <p className="text-xs text-slate-500 mb-1">Avg Memory</p>
                   <p className="font-bold text-white font-mono">{selectedCandidate.mem}</p>
                 </div>
              </div>

              <div>
                <h3 className="font-bold text-white mb-2 flex items-center"><AssignmentIcon className="mr-2 text-slate-400" fontSize="small"/> Submitted Code</h3>
                <div className="bg-[#1e1e1e] p-4 rounded-lg font-mono text-sm text-slate-300 h-48 overflow-y-auto">
                  <pre>
{`// Problem: Maximum Subarray
int maxSubArray(vector<int>& nums) {
    int max_so_far = nums[0];
    int curr_max = nums[0];
    
    for (int i = 1; i < nums.size(); i++) {
        curr_max = max(nums[i], curr_max + nums[i]);
        max_so_far = max(max_so_far, curr_max);
    }
    return max_so_far;
}`}
                  </pre>
                </div>
              </div>

              <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center space-x-2 text-green-400">
                  <WarningIcon fontSize="small" />
                  <span className="text-sm font-bold">Plagiarism Check: 2% (Safe)</span>
                </div>
                <div className="flex space-x-3">
                  <button className="bg-red-500/10 hover:bg-red-500 border border-red-500/30 text-red-400 hover:text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center text-sm">
                    <CancelIcon fontSize="small" className="mr-1"/> Reject
                  </button>
                  <button className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center text-sm">
                    <CheckCircleIcon fontSize="small" className="mr-1"/> Approve for R2
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-500">
              <AssignmentIcon style={{ fontSize: 60 }} className="mb-4 opacity-50" />
              <p>Select a candidate to review their coding assessment.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
