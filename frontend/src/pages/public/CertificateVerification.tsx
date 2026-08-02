import React, { useState } from 'react';
import { ShieldCheck, Search, Award, Building2, Calendar } from 'lucide-react';

const CertificateVerification = () => {
  const [certId, setCertId] = useState('');
  const [verified, setVerified] = useState<boolean | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim() !== '') {
      setVerified(true);
    }
  };

  return (
    <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 -z-10" />
      
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-500/20 text-primary-400 mb-6 border border-primary-500/30">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-3">Certificate Verification</h1>
          <p className="text-slate-400 text-lg">Enter the Certificate ID to verify its authenticity.</p>
        </div>

        <form onSubmit={handleVerify} className="relative w-full mb-12">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
          <input 
            type="text" 
            placeholder="e.g., CERT-2026-10492" 
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            className="w-full pl-16 pr-40 py-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-slate-500 text-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all shadow-2xl"
          />
          <button 
            type="submit"
            className="absolute right-3 top-3 bottom-3 px-8 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl transition-colors text-lg shadow-lg shadow-primary-600/30"
          >
            Verify
          </button>
        </form>

        {verified && (
          <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-black/50 transform animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="flex items-center gap-3 text-green-600 font-bold text-xl mb-8 pb-6 border-b border-slate-100">
              <CheckCircle2 size={28} /> Valid Certificate Found
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Student Name</p>
                <p className="text-xl font-bold text-slate-800">John Doe</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Domain</p>
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <Award size={18} className="text-primary-500" /> Java Backend
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Company</p>
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <Building2 size={18} className="text-blue-500" /> TechFlow Solutions
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">Duration</p>
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <Calendar size={18} className="text-orange-500" /> July 2026 - Aug 2026
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
              <div className="text-sm text-slate-500">
                Issued on: <span className="font-bold text-slate-700">August 31, 2026</span>
              </div>
              <button className="text-primary-600 font-bold hover:underline">
                Download Verification Report
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Extracted CheckCircle2 from lucide-react to avoid import conflicts if we modify it
import { CheckCircle2 } from 'lucide-react';

export default CertificateVerification;
