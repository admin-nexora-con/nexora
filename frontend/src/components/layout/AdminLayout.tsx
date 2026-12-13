import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  BookOpen,
  Bell,
  Menu,
  X
} from 'lucide-react';

import { useAuthStore } from '../../store/authStore';

const AdminLayout = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const logout = useAuthStore(state => state.logout);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Students', path: '/admin/students', icon: <Users size={20} /> },
    { name: 'Alerts', path: '/admin/alerts', icon: <Bell size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 glass border-r border-border hidden md:flex flex-col">
        <div className="p-6">
          <Link to="/admin" className="text-2xl font-black text-primary-600 flex items-center gap-2">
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
                logout();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 font-medium transition-colors"
            >
              <LogOut size={20} /> Logout
            </button>
          </div>
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-500 to-blue-500 shadow-md"></div>
            <div>
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="min-w-0 flex-1 flex flex-col relative z-0 h-dvh overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 shrink-0 glass border-b border-border flex items-center justify-between gap-2 px-4 md:px-8 z-10 sticky top-0">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="admin-mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="md:hidden shrink-0 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          <h1 className="min-w-0 truncate text-base md:text-lg font-semibold text-slate-800 dark:text-slate-200">
            {navItems.find(i => i.path === location.pathname)?.name || 'Admin Portal'}
          </h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin/alerts" className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Bell size={20} className="text-slate-600 dark:text-slate-300" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </Link>
          </div>
        </header>

        {menuOpen && (
          <nav id="admin-mobile-nav" aria-label="Admin navigation" className="md:hidden shrink-0 max-h-[50dvh] overflow-y-auto border-b border-border bg-white dark:bg-slate-900 p-3 space-y-1">
            {navItems.map(item => (
              <Link key={item.path} to={item.path} onClick={() => setMenuOpen(false)} aria-current={location.pathname === item.path ? "page" : undefined} className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${location.pathname === item.path ? 'bg-primary-50 dark:bg-slate-800 text-primary-600' : 'text-slate-700 dark:text-slate-200'}`}>
                {item.icon} {item.name}
              </Link>
            ))}
            <button type="button" onClick={() => { setMenuOpen(false); logout(); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 font-medium"><LogOut size={20} /> Logout</button>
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

export default AdminLayout;
