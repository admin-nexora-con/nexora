import React, { useState } from 'react';
import { CalendarDays, Plus, Search, Edit2, Users, Play, Square } from 'lucide-react';

const mockBatches = [
  { id: 1, name: 'July 2026', startDate: '2026-07-01', endDate: '2026-07-31', students: 450, status: 'ACTIVE' },
  { id: 2, name: 'August 2026', startDate: '2026-08-01', endDate: '2026-08-31', students: 0, status: 'UPCOMING' },
  { id: 3, name: 'June 2026', startDate: '2026-06-01', endDate: '2026-06-30', students: 380, status: 'CLOSED' },
];

const BatchManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Internship Batches</h2>
          <p className="text-slate-500 text-sm">Create and manage monthly internship cohorts.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20">
          <Plus size={18} /> New Batch
        </button>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border flex justify-between items-center bg-white/50 dark:bg-slate-900/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search batches..."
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
                <th className="px-6 py-4 font-medium">Batch Name</th>
                <th className="px-6 py-4 font-medium">Duration</th>
                <th className="px-6 py-4 font-medium">Enrolled Students</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockBatches.map((batch) => (
                <tr key={batch.id} className="border-b border-border hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-blue-100 text-blue-600 flex items-center justify-center">
                        <CalendarDays size={16} />
                      </div>
                      <span className="font-medium text-slate-700 dark:text-slate-200">{batch.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {batch.startDate} to {batch.endDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-sm font-medium">
                      <Users size={16} className="text-slate-400" />
                      {batch.students}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      batch.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 
                      batch.status === 'UPCOMING' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {batch.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      {batch.status === 'UPCOMING' && (
                        <button className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors" title="Start Batch">
                          <Play size={16} />
                        </button>
                      )}
                      {batch.status === 'ACTIVE' && (
                        <button className="p-1.5 text-orange-600 hover:bg-orange-50 rounded-md transition-colors" title="Close Batch">
                          <Square size={16} />
                        </button>
                      )}
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Edit">
                        <Edit2 size={16} />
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

export default BatchManagement;
