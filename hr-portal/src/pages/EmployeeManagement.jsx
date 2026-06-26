import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AddIcon from '@mui/icons-material/Add';

export default function EmployeeManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const employees = [
    { id: 'ST-1001', name: 'Arjun Patel', dept: 'Engineering', role: 'Principal Engineer', joinDate: '2019-03-15', status: 'Active' },
    { id: 'ST-1045', name: 'Sneha Rao', dept: 'Sales', role: 'VP Sales Asia', joinDate: '2020-08-01', status: 'Active' },
    { id: 'ST-2102', name: 'Rahul Sharma', dept: 'Marketing', role: 'Campaign Manager', joinDate: '2022-11-10', status: 'On Leave' },
    { id: 'ST-3044', name: 'Priya Desai', dept: 'Finance', role: 'CFO', joinDate: '2018-01-10', status: 'Active' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Employee Management</h1>
          <p className="text-slate-400">View, update, and manage the complete employee directory.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-lg shadow-blue-500/20 transition-colors">
          <AddIcon className="mr-2" fontSize="small" /> Add Employee
        </button>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 flex items-center space-x-4 bg-slate-800/30">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by ID, Name, or Department..." 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
              <tr>
                <th className="px-6 py-4">EMP ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Join Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-blue-400 font-bold">{emp.id}</td>
                  <td className="px-6 py-4 font-bold text-white">{emp.name}</td>
                  <td className="px-6 py-4">{emp.dept}</td>
                  <td className="px-6 py-4">{emp.role}</td>
                  <td className="px-6 py-4">{emp.joinDate}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${emp.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex justify-end space-x-3">
                    <button className="text-slate-400 hover:text-blue-400 transition-colors" title="Edit Profile"><EditIcon fontSize="small" /></button>
                    {emp.status === 'Active' ? (
                      <button className="text-slate-400 hover:text-red-400 transition-colors" title="Deactivate"><BlockIcon fontSize="small" /></button>
                    ) : (
                      <button className="text-slate-400 hover:text-green-400 transition-colors" title="Activate"><CheckCircleIcon fontSize="small" /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
