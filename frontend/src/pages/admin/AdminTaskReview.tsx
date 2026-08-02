import React, { useState } from 'react';
import { Search, CheckCircle2, XCircle, ExternalLink, Code, MessageSquare } from 'lucide-react';

const mockSubmissions = [
  { id: 1, studentName: 'John Doe', taskName: 'Setup Java & Spring Boot Environment', domain: 'Java Backend', submittedDate: '2 hours ago', driveLink: 'https://drive.google.com', githubLink: 'https://github.com' },
  { id: 2, studentName: 'Jane Smith', taskName: 'Build React UI', domain: 'Frontend MERN', submittedDate: '5 hours ago', driveLink: 'https://drive.google.com', githubLink: '' },
];

const AdminTaskReview = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [remarks, setRemarks] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Task Verification</h2>
          <p className="text-slate-500 text-sm">Review student submissions and unlock their next task.</p>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border bg-white/50 dark:bg-slate-900/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by student or task..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="p-6 space-y-6">
          {mockSubmissions.map((sub) => (
            <div key={sub.id} className="border border-border rounded-xl p-5 bg-white dark:bg-slate-800/50 flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{sub.taskName}</h3>
                    <p className="text-sm text-slate-500">Submitted by <span className="font-semibold text-primary-600">{sub.studentName}</span> • {sub.domain} • {sub.submittedDate}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a href={sub.driveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
                    <ExternalLink size={16} /> View Drive Submission
                  </a>
                  {sub.githubLink && (
                    <a href={sub.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:underline">
                        <Code size={14} /> GitHub Repo
                      </a>
                  )}
                </div>
              </div>

              <div className="w-full md:w-72 bg-slate-50 dark:bg-slate-900 rounded-lg p-4 flex flex-col gap-3">
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 text-slate-400" size={16} />
                  <textarea 
                    placeholder="Enter remarks for student..."
                    rows={2}
                    className="w-full pl-9 pr-3 py-2 rounded-md border border-border bg-white dark:bg-slate-800 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-md transition-colors">
                    <CheckCircle2 size={16} /> Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-md transition-colors">
                    <XCircle size={16} /> Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminTaskReview;
