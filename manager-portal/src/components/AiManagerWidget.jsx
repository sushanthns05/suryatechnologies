import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';

export default function AiManagerWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello Manager! I'm Surya AI. I can help you draft performance reviews, analyze team velocity, or summarize recent audit logs. What do you need?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response for managers
    setTimeout(() => {
      const aiMsg = { 
        id: Date.now() + 1, 
        text: "I am analyzing the latest KPI metrics for your department. I will prepare a comprehensive report and draft an email for the executive team shortly.", 
        sender: 'ai' 
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-80 h-[450px] glass-panel border border-blue-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden bg-slate-900/95"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-blue-700 to-indigo-800 flex justify-between items-center text-white border-b border-blue-500/50">
              <div className="flex items-center space-x-2">
                <SmartToyIcon fontSize="small" className="text-blue-300" />
                <span className="font-bold text-sm tracking-wide">Surya AI (Manager Edition)</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-red-400 transition-colors">
                <CloseIcon fontSize="small" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-none shadow-md' 
                      : 'bg-slate-800/80 text-slate-200 rounded-bl-none border border-slate-600/50 shadow-inner'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-3 py-2 flex space-x-2 overflow-x-auto no-scrollbar border-t border-slate-700/50 bg-slate-800/30">
              <button onClick={() => setInput("Draft a performance review for Aarav")} className="whitespace-nowrap text-xs bg-slate-700 text-blue-300 px-3 py-1.5 rounded-full hover:bg-slate-600 transition-colors border border-slate-600">Draft Review</button>
              <button onClick={() => setInput("Summarize last week's team velocity")} className="whitespace-nowrap text-xs bg-slate-700 text-blue-300 px-3 py-1.5 rounded-full hover:bg-slate-600 transition-colors border border-slate-600">Velocity Report</button>
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-slate-700/50 bg-slate-900">
              <form onSubmit={handleSend} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Command Surya AI..."
                  className="flex-1 bg-slate-800 border border-slate-600/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 focus:bg-slate-800 transition-all shadow-inner"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                >
                  <SendIcon fontSize="small" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-tr from-blue-700 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] border-2 border-white/10"
      >
        {isOpen ? <CloseIcon /> : <AutoAwesomeIcon />}
      </motion.button>
    </div>
  );
}
