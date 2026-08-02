import React, { useState } from 'react';
import { Building2, Plus, Search, Edit2, Trash2 } from 'lucide-react';

const mockCompanies = [
  { id: 1, name: 'TechFlow Solutions', hrName: 'Sarah Jenkins', email: 'hr@techflow.com', status: 'Active' },
  { id: 2, name: 'Quantum Data Corp', hrName: 'Michael Chang', email: 'careers@quantum.com', status: 'Active' },
  { id: 3, name: 'Nexus Innovations', hrName: 'Priya Patel', email: 'join@nexus.io', status: 'Inactive' },
];

const CompanyManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Company Management</h2>
          <p className="text-slate-500 text-sm">Manage partnering companies for certificates and offer letters.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20">
          <Plus size={18} /> Add Company
        </button>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border flex justify-between items-center bg-white/50 dark:bg-slate-900/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-border text-sm text-slate-500">
                <th className="px-6 py-4 font-medium">Company Name</th>
                <th className="px-6 py-4 font-medium">HR Contact</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockCompanies.map((company) => (
                <tr key={company.id} className="border-b border-border hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-primary-100 text-primary-600 flex items-center justify-center">
                        <Building2 size={16} />
                      </div>
                      <span className="font-medium text-slate-700 dark:text-slate-200">{company.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{company.hrName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{company.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      company.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {company.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompanyManagement;
