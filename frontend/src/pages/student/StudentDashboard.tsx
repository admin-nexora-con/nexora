import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, CheckCircle, ArrowRight, Activity, BookOpen, Clock, Target, Download, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../api/axios';

const StudentDashboard = () => {
  const user = useAuthStore(state => state.user);
  
  // Interactive hover state for cards
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);

  const [paymentApproved, setPaymentApproved] = useState(false);
  useEffect(() => {
    let active = true;
    api.get('/payments/my-payment').then(res => {
      if (active) setPaymentApproved(res.data?.status === 'APPROVED');
    }).catch(() => { if (active) setPaymentApproved(false); });
    return () => { active = false; };
  }, [user?.id]);

  const handleDownloadCertificate = async () => {
    if (!paymentApproved || !user) return;
    setIsGeneratingCert(true);
    try {
      const response = await api.get('/payments/my-certificate', { responseType: 'blob' });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'NEXORA_Certificate.pdf';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setPaymentApproved(false);
      alert('Certificate unavailable. Payment must be approved by the admin.');
    } finally { setIsGeneratingCert(false); }
  };

  const stats = [
    {
      id: 1,
      title: "Current Domain",
      value: user?.domain || "Not Selected",
      icon: <Target className="text-blue-500" size={24} />,
      color: "from-blue-500/20 to-blue-600/10",
      border: "border-blue-200 dark:border-blue-800",
      link: "/student/profile",
      linkText: "Update Profile"
    },
    {
      id: 2,
      title: "Task Progress",
      value: "0/6 Completed",
      icon: <CheckCircle className="text-green-500" size={24} />,
      color: "from-green-500/20 to-green-600/10",
      border: "border-green-200 dark:border-green-800",
      link: "/student/tasks",
      linkText: "Resume Work"
    },
    {
      id: 3,
      title: "Next Milestone",
      value: "Certificate",
      icon: <Trophy className="text-yellow-500" size={24} />,
      color: "from-yellow-500/20 to-yellow-600/10",
      border: "border-yellow-200 dark:border-yellow-800",
      link: "/student/certificate",
      linkText: "View Requirements"
    },
    {
      id: 4,
      title: "Active Discussions",
      value: "3 Forums",
      icon: <Activity className="text-purple-500" size={24} />,
      color: "from-purple-500/20 to-purple-600/10",
      border: "border-purple-200 dark:border-purple-800",
      link: "/student/forums",
      linkText: "Join Chat"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-blue-600 p-8 text-white shadow-xl shadow-primary-500/20">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-20 transform rotate-12 transition-transform duration-700 hover:rotate-45">
          <BookOpen size={200} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl font-black mb-2">
            Welcome back, {user?.firstName || 'Student'}! 👋
          </h1>
          <p className="text-primary-100 mb-6 text-lg">
            You're making great progress. Ready to tackle your next internship module and earn your certificate?
          </p>
          <Link 
            to="/student/tasks" 
            className="inline-flex items-center gap-2 bg-white text-primary-600 hover:bg-primary-50 px-6 py-3 rounded-xl font-bold transition-all hover:scale-105 shadow-lg shadow-black/10"
          >
            Start Next Task <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Interactive Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div 
            key={stat.id}
            onMouseEnter={() => setHoveredCard(stat.id)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`glass-card p-6 rounded-2xl border ${stat.border} transition-all duration-300 transform ${
              hoveredCard === stat.id ? '-translate-y-2 shadow-xl' : 'shadow-sm'
            } bg-gradient-to-br ${stat.color} hover:opacity-100`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-white dark:bg-slate-900 shadow-sm transition-transform duration-300 ${hoveredCard === stat.id ? 'scale-110' : 'scale-100'}`}>
                {stat.icon}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">{stat.title}</p>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">{stat.value}</h3>
              <Link 
                to={stat.link} 
                className={`text-sm font-bold flex items-center gap-1 transition-colors ${
                  hoveredCard === stat.id ? 'text-primary-600' : 'text-slate-400'
                }`}
              >
                {stat.linkText} <ArrowRight size={14} className={`transition-transform ${hoveredCard === stat.id ? 'translate-x-1' : ''}`} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Recommended Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Clock className="text-primary-500" size={24} /> Recent Activity
            </h2>
          </div>
          <div className="space-y-4 relative">
            <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800"></div>
            
            <div className="relative pl-10 group cursor-pointer">
              <div className="absolute left-2 top-1.5 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform shadow-md"></div>
              <p className="text-sm text-slate-500 mb-1">Just now</p>
              <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-border group-hover:border-blue-200 transition-colors">
                <p className="font-semibold text-slate-800 dark:text-slate-200">Logged into portal</p>
                <p className="text-sm text-slate-500 mt-1">Ready to start working on tasks.</p>
              </div>
            </div>

            <div className="relative pl-10 group cursor-pointer">
              <div className="absolute left-2 top-1.5 w-4 h-4 rounded-full bg-green-500 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform shadow-md"></div>
              <p className="text-sm text-slate-500 mb-1">Previously</p>
              <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-border group-hover:border-green-200 transition-colors">
                <p className="font-semibold text-slate-800 dark:text-slate-200">Account Created</p>
                <p className="text-sm text-slate-500 mt-1">Welcome to Nexora!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-border bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
          <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/student/profile" className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary-500 hover:shadow-md transition-all group">
              <span className="font-medium group-hover:text-primary-600 transition-colors">Complete Profile</span>
              <div className="w-8 h-8 rounded-full bg-primary-50 dark:bg-slate-700 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                <ArrowRight size={16} className="text-primary-600" />
              </div>
            </Link>
            <Link to="/student/tasks" className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:shadow-md transition-all group">
              <span className="font-medium group-hover:text-blue-600 transition-colors">View Assigned Tasks</span>
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <ArrowRight size={16} className="text-blue-600" />
              </div>
            </Link>
            {paymentApproved ? <button 
              onClick={handleDownloadCertificate}
              disabled={isGeneratingCert}
              className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 border border-green-400 hover:shadow-lg transition-all group disabled:opacity-75 disabled:cursor-not-allowed"
            >
              <span className="font-bold text-white flex items-center gap-2">
                {isGeneratingCert ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                {isGeneratingCert ? 'Generating PDF...' : 'Download Certificate'}
              </span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <ArrowRight size={16} className="text-white" />
              </div>
            </button> : <Link to="/student/certificate" className="flex items-center justify-between p-4 rounded-xl border border-border text-slate-600 dark:text-slate-300"><span>Certificate locked — complete payment</span><ArrowRight size={18} /></Link>}
          </div>
        </div>
      </div>

    </div>
  );
};

export default StudentDashboard;
