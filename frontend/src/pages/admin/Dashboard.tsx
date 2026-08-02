import React from 'react';
import { Users, Building2, CalendarDays, IndianRupee, Activity, CheckCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/axios';

const AdminDashboard = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: async () => {
      const res = await api.get('/admin/stats');
      return res.data;
    }
  });

  const { data: monthlyStats } = useQuery({
    queryKey: ['monthlyStats'],
    queryFn: async () => {
      const res = await api.get('/admin/stats/users-by-month');
      return res.data;
    }
  });

  const statCards = [
    { title: 'Registered Students', value: stats?.totalStudents || 0, icon: <Users className="text-blue-500" />, gradient: 'from-blue-500 to-blue-600' },
    { title: 'Offer Letter Requests', value: stats?.totalRequests || 0, icon: <Activity className="text-primary-500" />, gradient: 'from-primary-500 to-primary-600' },
    { title: 'Verified Certificates', value: 0, icon: <CheckCircle className="text-green-500" />, gradient: 'from-green-500 to-green-600' }
  ];

  if (isLoading) return <div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-6 py-1"><div className="h-2 bg-slate-200 rounded"></div></div></div>;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
          Dashboard Overview
        </h2>
        <p className="text-slate-500 mt-1">Welcome to the Nexora Super Admin portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl flex items-center justify-between hover:-translate-y-1 transition-transform cursor-pointer group relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${stat.gradient}`} />
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
              <p className="text-3xl font-bold mt-1 text-foreground">{stat.value}</p>
            </div>
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:scale-110 transition-transform">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6 rounded-2xl mt-8">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <Users size={20} className="text-primary-600" /> Monthly Registrations
        </h3>
        
        {monthlyStats ? (
          <div className="flex items-end justify-between h-64 gap-2 pt-4">
            {monthlyStats.slice().reverse().map((stat: any, idx: number) => {
              // Find max for scaling
              const maxVal = Math.max(...monthlyStats.map((s: any) => s.users), 10);
              const heightPercentage = Math.max((stat.users / maxVal) * 100, 5); // at least 5% height
              return (
                <div key={idx} className="flex flex-col items-center flex-1 group">
                  <div className="w-full flex justify-center items-end h-full relative">
                    {/* Tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-800 text-white text-xs px-2 py-1 rounded transition-opacity">
                      {stat.users} Users
                    </div>
                    {/* Bar */}
                    <div 
                      className="w-full max-w-[60px] bg-primary-500 hover:bg-primary-400 rounded-t-md transition-all duration-500 ease-out"
                      style={{ height: `${heightPercentage}%` }}
                    ></div>
                  </div>
                  <div className="mt-3 text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.month}</div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400 text-sm">
            Loading chart data...
          </div>
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;
