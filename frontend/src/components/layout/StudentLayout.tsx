import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCircle, 
  CheckSquare, 
  MessageSquare,
  Award,
  Bell,
  LogOut,
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const StudentLayout = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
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
      <aside className="w-64 shrink-0 glass border-r border-border hidden md:flex flex-col">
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
      <main className="min-w-0 flex-1 flex flex-col relative z-0 h-dvh overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 shrink-0 glass border-b border-border flex items-center justify-between gap-2 px-4 md:px-8 z-10 sticky top-0">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="student-mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden shrink-0 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          <h1 className="min-w-0 truncate text-base md:text-lg font-semibold text-slate-800 dark:text-slate-200">
            {navItems.find(i => i.path === location.pathname)?.name || 'Student Portal'}
          </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell size={20} className="text-slate-600 dark:text-slate-300" />
            </button>
          </div>
        </header>

        {menuOpen && (
          <nav id="student-mobile-nav" aria-label="Student navigation" className="md:hidden shrink-0 max-h-[50dvh] overflow-y-auto border-b border-border bg-white dark:bg-slate-900 p-3 space-y-1">
            {navItems.map(item => (
              <Link key={item.path} to={item.path} onClick={() => setMenuOpen(false)} aria-current={location.pathname === item.path ? "page" : undefined} className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${location.pathname === item.path ? 'bg-primary-50 dark:bg-slate-800 text-primary-600' : 'text-slate-700 dark:text-slate-200'}`}>
                {item.icon} {item.name}
              </Link>
            ))}
            <button type="button" onClick={() => { setMenuOpen(false); useAuthStore.getState().logout(); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 font-medium"><LogOut size={20} /> Logout</button>
          </nav>
        )}

        {/* Dynamic Page Content */}
        <div className="min-w-0 flex-1 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-blue-50/50 dark:from-slate-900/80 dark:to-slate-950/80 -z-10 pointer-events-none" />
          <div className="min-w-0 p-4 md:p-8 pb-24">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
