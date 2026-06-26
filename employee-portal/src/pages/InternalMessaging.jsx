import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SendIcon from '@mui/icons-material/Send';
import TagIcon from '@mui/icons-material/Tag';

export default function InternalMessaging() {
  const [activeChannel, setActiveChannel] = useState('general');
  const [input, setInput] = useState('');

  const channels = ['general', 'engineering', 'design', 'watercooler'];
  
  const [messages, setMessages] = useState([
    { id: 1, user: 'Sushanth N S', text: 'Welcome to the new enterprise messaging system everyone!', time: '09:00 AM' },
    { id: 2, user: 'Rajesh Kumar', text: 'Looks amazing! Great job team.', time: '09:15 AM' },
    { id: 3, user: 'Aarav Sharma', text: 'Testing the new interface. The glassmorphism is slick.', time: '09:30 AM' },
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), user: 'You', text: input, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    setInput('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[calc(100vh-120px)] flex space-x-6 pb-6">
      
      {/* Channels Sidebar */}
      <div className="w-64 glass-panel rounded-xl border border-slate-700/50 flex flex-col p-4">
        <h2 className="font-bold text-white mb-4 uppercase text-xs tracking-wider text-slate-400">Channels</h2>
        <div className="space-y-1">
          {channels.map(channel => (
            <button 
              key={channel}
              onClick={() => setActiveChannel(channel)}
              className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                activeChannel === channel ? 'bg-blue-600/20 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50'
              }`}
            >
              <TagIcon fontSize="small" />
              <span className="font-medium text-sm">{channel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-panel rounded-xl border border-slate-700/50 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-slate-700/50 flex items-center px-6">
          <TagIcon className="text-slate-400 mr-2" />
          <h2 className="text-xl font-bold text-white">{activeChannel}</h2>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map(msg => (
            <div key={msg.id} className="flex space-x-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {msg.user.charAt(0)}
              </div>
              <div>
                <div className="flex items-baseline space-x-2">
                  <span className="font-bold text-slate-200">{msg.user}</span>
                  <span className="text-xs text-slate-500">{msg.time}</span>
                </div>
                <p className="text-slate-300 mt-1">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-700/50 bg-slate-800/30 rounded-b-xl">
          <form onSubmit={handleSend} className="flex items-center space-x-4 bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
              placeholder={`Message #${activeChannel}`}
            />
            <button type="submit" disabled={!input.trim()} className="text-blue-500 hover:text-blue-400 disabled:opacity-50 transition-colors">
              <SendIcon />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
