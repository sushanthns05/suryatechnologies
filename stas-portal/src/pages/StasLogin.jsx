import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function StasLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    let role = null;

    if (username === 'stceo' && password === 'ceo@suryatechnology') {
      role = 'ceo';
    } else if ((username === 'sthr' || username === 'sthumanresources') && 
               (password === 'hr@suryatechnology' || password === 'humanresources@suryatechnologies')) {
      role = 'hr';
    } else if (username.startsWith('stmanager') && 
               password.toLowerCase().includes('manager@suryatechnology')) {
      // Simplified manager check
      role = 'manager';
    } else if (username === 'stinterviewer' && password === 'interviewer@suryatechnology') {
      role = 'interviewer';
    }

    if (role) {
      localStorage.setItem('stas_role', role);
      localStorage.setItem('stas_auth', 'true');
      navigate('/');
    } else {
      setError('Invalid credentials. Please check your username and password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 rounded-3xl border border-slate-700/50 w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-slate-800 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg border border-slate-700">
             <span className="text-blue-400 font-bold text-2xl tracking-wider">STAS</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">STAS Internal</h1>
          <p className="text-slate-400 text-sm">Surya Talent Acquisition System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6 text-slate-300">
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm text-center">
              {error}
            </motion.div>
          )}
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="e.g. stceo or sthr"
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="••••••••"
              required 
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3 rounded-xl transition-all shadow-lg mt-4"
          >
            Authenticate
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-500 space-y-1">
          <p>Authorized Personnel Only.</p>
          <p>Use your designated portal credentials.</p>
        </div>
      </motion.div>
    </div>
  );
}
