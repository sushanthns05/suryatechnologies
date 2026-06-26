import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SecurityIcon from '@mui/icons-material/Security';
import PhonelinkLockIcon from '@mui/icons-material/PhonelinkLock';
import HistoryIcon from '@mui/icons-material/History';
import VpnKeyIcon from '@mui/icons-material/VpnKey';

export default function SecurityCenter() {
  const [mfaEnabled, setMfaEnabled] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Security Center</h1>
        <p className="text-slate-400">Manage your enterprise account security, active sessions, and 2FA settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 2FA Panel */}
        <div className="lg:col-span-2 glass-panel p-8 rounded-2xl border border-slate-700/50">
          <div className="flex items-center space-x-3 mb-6 border-b border-slate-700/50 pb-4">
            <SecurityIcon className="text-blue-400" fontSize="large" />
            <div>
              <h2 className="text-xl font-bold text-white">Two-Factor Authentication (2FA)</h2>
              <p className="text-sm text-slate-400">Add an extra layer of security to your enterprise account.</p>
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-800/30 p-6 rounded-xl border border-slate-700 mb-6">
            <div>
              <h3 className="font-bold text-white mb-1">Authenticator App</h3>
              <p className="text-sm text-slate-400 max-w-md">Use an app like Google Authenticator or Authy to generate one-time verification codes.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={mfaEnabled} onChange={() => setMfaEnabled(!mfaEnabled)} />
              <div className="w-14 h-7 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {mfaEnabled && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-blue-500/10 border border-blue-500/30 p-6 rounded-xl text-blue-100 text-sm">
              <p className="mb-4"><strong>Setup Instructions:</strong> Scan the QR code below using your Authenticator app, then enter the 6-digit code to verify setup.</p>
              <div className="w-32 h-32 bg-white p-2 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-black text-xs text-center font-bold">QR CODE PLACEHOLDER</span>
              </div>
              <div className="flex space-x-2">
                <input type="text" placeholder="000000" className="flex-1 bg-slate-900 border border-blue-500/50 rounded-lg px-4 text-center tracking-widest text-lg font-mono focus:outline-none focus:border-blue-400" />
                <button className="bg-blue-600 px-6 rounded-lg font-bold hover:bg-blue-500 transition-colors">Verify</button>
              </div>
            </motion.div>
          )}

          <div className="mt-6 pt-6 border-t border-slate-700/50">
            <h3 className="font-bold text-white mb-4 flex items-center"><VpnKeyIcon className="mr-2 text-slate-400" /> Passkeys & Biometrics</h3>
            <button className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-sm text-slate-300 hover:bg-slate-700 transition-colors">
              Register Windows Hello / Touch ID
            </button>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col h-full">
          <div className="flex items-center space-x-2 mb-6">
            <PhonelinkLockIcon className="text-purple-400" />
            <h2 className="text-xl font-bold text-white">Active Sessions</h2>
          </div>

          <div className="space-y-4 flex-1">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-white text-sm">Windows PC - Chrome</h4>
                  <p className="text-xs text-slate-400 mt-1">Bangalore, India • IP: 192.168.1.5</p>
                </div>
                <span className="bg-green-500/20 text-green-400 text-[10px] font-bold px-2 py-1 rounded uppercase">Current Session</span>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-white text-sm">Surya Smartphone - App</h4>
                  <p className="text-xs text-slate-400 mt-1">Mumbai, India • Last active: 2h ago</p>
                </div>
                <button className="text-red-400 text-xs font-bold hover:text-red-300">Revoke</button>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Log */}
        <div className="lg:col-span-3 glass-panel p-6 rounded-2xl border border-slate-700/50 mt-2">
          <div className="flex items-center space-x-2 mb-6">
            <HistoryIcon className="text-slate-400" />
            <h2 className="text-lg font-bold text-white">Recent Security Events</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
                <tr>
                  <th className="px-6 py-3 rounded-tl-lg">Event</th>
                  <th className="px-6 py-3">Location/IP</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 rounded-tr-lg">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-700/50">
                  <td className="px-6 py-4 font-medium text-white">Successful Login</td>
                  <td className="px-6 py-4">Bangalore, IN</td>
                  <td className="px-6 py-4 text-green-400">Success</td>
                  <td className="px-6 py-4">Today, 09:00 AM</td>
                </tr>
                <tr className="border-b border-slate-700/50">
                  <td className="px-6 py-4 font-medium text-white">Password Changed</td>
                  <td className="px-6 py-4">Bangalore, IN</td>
                  <td className="px-6 py-4 text-green-400">Success</td>
                  <td className="px-6 py-4">Jun 15, 2026</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-white">Failed Login Attempt</td>
                  <td className="px-6 py-4">Unknown</td>
                  <td className="px-6 py-4 text-red-400">Blocked</td>
                  <td className="px-6 py-4">May 02, 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
