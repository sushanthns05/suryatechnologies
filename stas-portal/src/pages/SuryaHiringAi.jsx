import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import CodeIcon from '@mui/icons-material/Code';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import RecommendIcon from '@mui/icons-material/Recommend';

export default function SuryaHiringAi() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'STAS AI Initialized. I can detect weak areas in candidate code, suggest interview questions, and rank applicants.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let response = "I've analyzed the recent applications. Based on skills and experience, I recommend fast-tracking Candidate #ST-C492.";
      
      if (userMsg.toLowerCase().includes('code') || userMsg.toLowerCase().includes('weak')) {
        response = "Code Analysis for John Smith (Round 1):\n- Time Complexity: O(n) (Optimal)\n- Space Complexity: O(n) (Sub-optimal, could be O(1))\n- Weakness: Did not handle edge cases like empty arrays.\n- Plagiarism Score: 2% (Safe)";
      } else if (userMsg.toLowerCase().includes('question')) {
        response = "Suggested Round 2 Questions for SDE-2:\n1. 'Design a rate limiter for a distributed API.'\n2. 'How would you optimize database indexing for a heavily read-skewed table?'\n3. 'Explain the difference between TCP and UDP in the context of streaming.'";
      } else if (userMsg.toLowerCase().includes('rank')) {
        response = "Current Top Candidates for SDE-2:\n1. Sarah Connor (92/100, Passed R2)\n2. John Smith (85/100, Pending R2)\n3. Emily Chen (81/100, Pending R2)";
      }
      
      setMessages(prev => [...prev, { sender: 'ai', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const executeCommand = (cmd) => {
    setInput(cmd);
    handleSend({ preventDefault: () => {} });
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.2)] z-50 border border-blue-500/50 hover:bg-slate-700 transition-colors"
          >
            <AutoAwesomeIcon />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-96 h-[500px] bg-[#0f172a]/95 backdrop-blur-xl border border-blue-500/30 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-700/50 bg-slate-800 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <AutoAwesomeIcon className="text-blue-400" fontSize="small" />
                <span className="font-bold text-white tracking-wide">Surya Hiring AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <CloseIcon fontSize="small" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-sm' 
                      : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm whitespace-pre-line'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-slate-700 text-slate-200 p-3 rounded-xl rounded-tl-sm text-sm flex space-x-1 items-center">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
            </div>

            {/* Commands */}
            <div className="px-4 py-2 border-t border-slate-700/50 flex space-x-2 overflow-x-auto custom-scrollbar">
               <button onClick={() => executeCommand('Analyze Code')} className="flex items-center whitespace-nowrap bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 px-3 py-1.5 rounded-full text-xs transition-colors">
                 <CodeIcon fontSize="inherit" className="mr-1 text-blue-400" /> Analyze Code
               </button>
               <button onClick={() => executeCommand('Suggest Questions')} className="flex items-center whitespace-nowrap bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 px-3 py-1.5 rounded-full text-xs transition-colors">
                 <PersonSearchIcon fontSize="inherit" className="mr-1 text-purple-400" /> Suggest Questions
               </button>
               <button onClick={() => executeCommand('Rank Candidates')} className="flex items-center whitespace-nowrap bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 px-3 py-1.5 rounded-full text-xs transition-colors">
                 <RecommendIcon fontSize="inherit" className="mr-1 text-green-400" /> Rank Candidates
               </button>
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-700/50 flex items-center space-x-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask STAS AI..."
                className="flex-1 bg-slate-800 border border-slate-600 text-white px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button 
                type="submit"
                disabled={!input.trim()}
                className="bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white p-2 rounded-lg transition-colors"
              >
                <SendIcon fontSize="small" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
