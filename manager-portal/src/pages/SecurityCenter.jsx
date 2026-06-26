import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SecurityIcon from '@mui/icons-material/Security';
import KeyIcon from '@mui/icons-material/Key';
import DevicesIcon from '@mui/icons-material/Devices';

export default function SecurityCenter() {
  const [mfaEnabled, setMfaEnabled] = useState(true);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Security Center</h1>
        <p className="text-slate-400">Manage multi-factor authentication and active manager sessions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
          <div className="flex items-center mb-6">
            <SecurityIcon className="text-blue-400 mr-3" fontSize="large" />
            <h2 className="text-xl font-bold text-white">Multi-Factor Authentication (MFA)</h2>
          </div>
          <p className="text-slate-400 mb-6">Add an extra layer of security to your Manager account. Required for approving budgets and promotions.</p>
          
          <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
            <div className="flex items-center">
              <KeyIcon className="text-slate-400 mr-3" />
              <div>
                <h3 className="font-bold text-white">Authenticator App</h3>
                <p className="text-xs text-slate-400">Google Authenticator or Authy</p>
              </div>
            </div>
            <button 
              onClick={() => setMfaEnabled(!mfaEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${mfaEnabled ? 'bg-blue-600' : 'bg-slate-600'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${mfaEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
          <div className="flex items-center mb-6">
            <DevicesIcon className="text-blue-400 mr-3" fontSize="large" />
            <h2 className="text-xl font-bold text-white">Active Sessions</h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/30 rounded-xl border border-blue-500/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-white">Windows PC - Chrome</h3>
                  <p className="text-xs text-slate-400 mt-1">IP: 192.168.1.45 • Current Session</p>
                </div>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded font-bold">Active Now</span>
              </div>
            </div>

            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-white">iPhone 14 Pro - Safari</h3>
                  <p className="text-xs text-slate-400 mt-1">IP: 10.0.0.12 • Last active 2 hours ago</p>
                </div>
                <button className="text-sm text-red-400 hover:text-red-300 font-bold">Revoke</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
