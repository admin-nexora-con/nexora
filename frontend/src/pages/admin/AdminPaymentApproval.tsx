import React, { useState } from 'react';
import { Search, CheckCircle2, XCircle, Image as ImageIcon } from 'lucide-react';

const mockPayments = [
  { id: 1, studentName: 'John Doe', domain: 'Java Backend', transactionId: 'UPI-9823748239', amount: '₹100', date: '1 hour ago', status: 'PENDING' },
  { id: 2, studentName: 'Jane Smith', domain: 'Frontend MERN', transactionId: 'UPI-1123490823', amount: '₹100', date: '3 hours ago', status: 'PENDING' },
];

const AdminPaymentApproval = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Payment Approvals</h2>
          <p className="text-slate-500 text-sm">Verify UPI screenshots and approve certificates for generation.</p>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border bg-white/50 dark:bg-slate-900/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Transaction ID or Name..."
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
                <th className="px-6 py-4 font-medium">Student Name</th>
                <th className="px-6 py-4 font-medium">Domain</th>
                <th className="px-6 py-4 font-medium">Transaction ID</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Screenshot</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-border hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-200">{payment.studentName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{payment.domain}</td>
                  <td className="px-6 py-4">
                    <code className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-bold text-slate-700 dark:text-slate-300">
                      {payment.transactionId}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{payment.date}</td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline font-medium">
                      <ImageIcon size={16} /> View Image
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-md text-sm font-medium transition-colors">
                        <CheckCircle2 size={16} /> Approve
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm font-medium transition-colors">
                        <XCircle size={16} /> Reject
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

export default AdminPaymentApproval;
