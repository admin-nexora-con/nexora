import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Plus, Search, Tag, CornerDownRight } from 'lucide-react';

const mockThreads = [
  { id: 1, title: 'How to configure Spring Security with JWT in React?', author: 'John Doe', replies: 12, likes: 45, domain: 'Java Backend', tags: ['Spring Boot', 'Security'], latestReply: '2 mins ago' },
  { id: 2, title: 'Getting CORS error while calling Vite from Spring Boot', author: 'Jane Smith', replies: 5, likes: 18, domain: 'Frontend MERN', tags: ['CORS', 'React'], latestReply: '1 hour ago' },
];

const DiscussionForum = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Discussion Forums</h2>
          <p className="text-slate-500 text-sm">Ask questions and help your peers within your domain.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20">
          <Plus size={18} /> New Topic
        </button>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border bg-white/50 dark:bg-slate-900/50 flex justify-between">
          <div className="flex gap-4 flex-1">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none text-sm"
              />
            </div>
            <select className="px-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none text-sm">
              <option>All Domains</option>
              <option>Java Backend</option>
              <option>Frontend MERN</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-border">
          {mockThreads.map((thread) => (
            <div key={thread.id} className="p-6 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors flex gap-6">
              <div className="hidden sm:flex flex-col items-center justify-center min-w-[60px] gap-1 text-slate-500">
                <div className="flex items-center gap-1 text-primary-600 bg-primary-50 dark:bg-primary-900/20 px-3 py-1 rounded-full text-sm font-medium">
                  <MessageSquare size={14} /> {thread.replies}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <ThumbsUp size={12} /> {thread.likes}
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer transition-colors mb-1">
                  {thread.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mb-3">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{thread.author}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span className="px-2 py-0.5 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{thread.domain}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span>Latest reply {thread.latestReply}</span>
                </div>
                <div className="flex gap-2">
                  {thread.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 px-2 py-0.5 rounded-md">
                      <Tag size={12} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscussionForum;
