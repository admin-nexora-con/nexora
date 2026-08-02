import React from 'react';
import { Share2, Users, Target, Copy, Trophy } from 'lucide-react';

const Referrals = () => {
  const referralCode = 'INTHUB-JOHND-89X';
  const referralLink = `https://Nexora.com/register?ref=${referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Refer & Earn</h2>
        <p className="text-slate-500 text-sm">Invite friends and earn rewards when they complete an internship.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-primary-500 to-blue-500 text-white flex flex-col items-center text-center">
          <Trophy size={48} className="mb-4 opacity-80" />
          <h3 className="text-3xl font-bold mb-1">0</h3>
          <p className="text-white/80 text-sm font-medium">Successful Referrals</p>
        </div>
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-center text-center">
          <Users size={32} className="mx-auto mb-4 text-blue-500" />
          <h3 className="text-3xl font-bold mb-1 text-foreground">12</h3>
          <p className="text-slate-500 text-sm font-medium">Total Clicks</p>
        </div>
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-center text-center">
          <Target size={32} className="mx-auto mb-4 text-orange-500" />
          <h3 className="text-3xl font-bold mb-1 text-foreground">3</h3>
          <p className="text-slate-500 text-sm font-medium">Pending Registrations</p>
        </div>
      </div>

      <div className="glass-card p-8 rounded-2xl">
        <h3 className="text-lg font-bold mb-4">Your Unique Link</h3>
        <p className="text-slate-500 mb-6 text-sm">Share this link across WhatsApp, LinkedIn, or Email. Anyone who registers using this link will be tracked to your account.</p>
        
        <div className="flex gap-4">
          <div className="relative flex-1">
            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={referralLink} 
              readOnly 
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-slate-50 dark:bg-slate-900/50 text-slate-600 font-mono text-sm focus:outline-none"
            />
          </div>
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-lg transition-colors font-medium"
          >
            <Copy size={18} /> Copy
          </button>
        </div>

        <div className="flex gap-4 mt-8 pt-8 border-t border-border justify-center">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 rounded-lg font-medium transition-colors">
            WhatsApp
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2]/20 rounded-lg font-medium transition-colors">
            LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
};

// Helper icon component since Link is already used by react-router
const LinkIcon = ({ className, size }: { className?: string, size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
  </svg>
);

export default Referrals;
