import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCircle, 
  CheckSquare, 
  MessageSquare,
  Award,
  Bell,
  LogOut,
  BookOpen
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const StudentLayout = () => {
  const location = useLocation();
  const user = useAuthStore(state => state.user);

  const navItems = [
    { name: 'Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
    { name: 'My Profile', path: '/student/profile', icon: <UserCircle size={20} /> },
    { name: 'Internship Tasks', path: '/student/tasks', icon: <CheckSquare size={20} /> },
    { name: 'Forums', path: '/student/forums', icon: <MessageSquare size={20} /> },
    { name: 'Certificate', path: '/student/certificate', icon: <Award size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-border hidden md:flex flex-col">
        <div className="p-6">
          <Link to="/student" className="text-2xl font-black text-primary-600 flex items-center gap-2">
            <BookOpen size={28} /> Nexora
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name}
                to={item.path} 
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-50 dark:bg-slate-800 text-primary-600 dark:text-primary-400' 
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {item.icon} {item.name}
              </Link>
            );
          })}
          
          <div className="pt-8">
            <button 
              onClick={() => {
                useAuthStore.getState().logout();
              }} 
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 font-medium transition-colors"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
              <UserCircle size={24} className="text-slate-500" />
            </div>
            <div>
              <p className="text-sm font-bold">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-slate-500">Student Intern</p>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative z-0 h-screen overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 glass border-b border-border flex items-center justify-between px-8 z-10 sticky top-0">
          <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
            {navItems.find(i => i.path === location.pathname)?.name || 'Student Portal'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell size={20} className="text-slate-600 dark:text-slate-300" />
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-blue-50/50 dark:from-slate-900/80 dark:to-slate-950/80 -z-10 pointer-events-none" />
          <div className="p-8 pb-24">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
