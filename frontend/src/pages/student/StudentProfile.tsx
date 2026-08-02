import React, { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Link as LinkIcon, Book, Award, Save, Briefcase } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../api/axios';

const PREDEFINED_DOMAINS = [
  "Cloud Computing",
  "Java Full Stack Developer",
  "UI/UX",
  "Data Science",
  "Artificial Intelligence & Machine Learning",
  "Cybersecurity & Ethical Hacking",
  "Python Development",
  "Web Development"
];

const StudentProfile = () => {
  const user = useAuthStore(state => state.user);

  const [profile, setProfile] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    domain: user?.domain || '',
    internshipPeriod: user?.internshipPeriod || '',
    collegeName: user?.collegeName || '',
    resumeUrl: '',
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
    skills: '',
    certifications: ''
  });

  useEffect(() => {
    if (user) {
      setProfile(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        domain: user.domain || prev.domain,
        internshipPeriod: user.internshipPeriod || prev.internshipPeriod,
        collegeName: user.collegeName || prev.collegeName
      }));
    }
  }, [user]);

  const completionPercentage = user?.profileCompletionPercentage || 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">My Profile</h2>
        <p className="text-slate-500 text-sm">Manage your personal information and professional links.</p>
      </div>

      {/* Completion Bar */}
      <div className="glass-card p-6 rounded-2xl">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h3 className="font-semibold">Profile Completion</h3>
            <p className="text-sm text-slate-500">Complete your profile to unlock certificate generation.</p>
          </div>
          <span className="text-2xl font-bold text-primary-600">{completionPercentage}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-blue-500 rounded-full transition-all duration-1000"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Profile Form */}
      <div className="glass-card p-8 rounded-2xl">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">First Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" value={profile.firstName} readOnly className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-slate-50 dark:bg-slate-900/50 text-slate-500 cursor-not-allowed" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" value={profile.lastName} readOnly className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-slate-50 dark:bg-slate-900/50 text-slate-500 cursor-not-allowed" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="email" value={profile.email} readOnly className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-slate-50 dark:bg-slate-900/50 text-slate-500 cursor-not-allowed" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Domain <span className="text-red-500">*</span></label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  list="domain-options"
                  value={profile.domain}
                  onChange={e => setProfile({...profile, domain: e.target.value})}
                  placeholder="Select or enter your domain"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                />
                <datalist id="domain-options">
                  {PREDEFINED_DOMAINS.map(d => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">Internship Period <span className="text-red-500">*</span></label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select 
                  value={profile.internshipPeriod}
                  onChange={e => setProfile({...profile, internshipPeriod: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all appearance-none" 
                >
                  <option value="" disabled>Select Duration</option>
                  <option value="1 Month">1 Month</option>
                  <option value="3 Months">3 Months</option>
                  <option value="6 Months">6 Months</option>
                </select>
              </div>
            </div>
          </div>

          <hr className="border-border my-6" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">College Name <span className="text-slate-400 font-normal">(Optional)</span></label>
              <div className="relative">
                <Book className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={profile.collegeName}
                  onChange={e => setProfile({...profile, collegeName: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">LinkedIn Profile <span className="text-slate-400 font-normal">(Optional)</span></label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="url" 
                  value={profile.linkedinUrl}
                  onChange={e => setProfile({...profile, linkedinUrl: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GitHub Profile <span className="text-slate-400 font-normal">(Optional)</span></label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="url" 
                  value={profile.githubUrl}
                  onChange={e => setProfile({...profile, githubUrl: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Skills (Comma separated) <span className="text-slate-400 font-normal">(Optional)</span></label>
            <div className="relative">
              <Book className="absolute left-3 top-3 text-slate-400" size={18} />
              <textarea 
                rows={2}
                value={profile.skills}
                onChange={e => setProfile({...profile, skills: e.target.value})}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none transition-all resize-none" 
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="button" 
              onClick={async () => {
                if (user) {
                  try {
                    const response = await api.put('/users/profile', {
                      domain: profile.domain,
                      internshipPeriod: profile.internshipPeriod,
                      collegeName: profile.collegeName,
                      linkedinUrl: profile.linkedinUrl,
                      githubUrl: profile.githubUrl,
                      skills: profile.skills
                    });
                    useAuthStore.getState().login(useAuthStore.getState().token as string, {
                      ...user,
                      domain: response.data.domain,
                      internshipPeriod: response.data.internshipPeriod,
                      collegeName: response.data.collegeName,
                      profileCompletionPercentage: response.data.profileCompletionPercentage
                    });
                    alert('Profile saved successfully! Your Internship Tasks have been generated based on your domain.');
                  } catch (err) {
                    console.error(err);
                    alert('Failed to save profile to the server. Please try again.');
                  }
                }
              }}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20"
            >
              <Save size={18} /> Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentProfile;
