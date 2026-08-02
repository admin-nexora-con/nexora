import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminAlerts from './pages/admin/AdminAlerts';
import AdminSettings from './pages/admin/AdminSettings';
import StudentLayout from './components/layout/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import StudentTasks from './pages/student/StudentTasks';
import DiscussionForum from './pages/student/DiscussionForum';
import Referrals from './pages/student/Referrals';
import CertificatePayment from './pages/student/CertificatePayment';

import CertificateVerification from './pages/public/CertificateVerification';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { useAuthStore } from './store/authStore';

const queryClient = new QueryClient();

// Placeholder for unauthenticated layout or generic layout
const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) return <>{children}</>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground">
      {children}
    </div>
  );
};

const App = () => {
  const initializeAuth = useAuthStore(state => state.initialize);

  React.useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppLayout>
          <Routes>
            {/* Redirect root based on auth status in ProtectedRoute, or generic redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRole="ADMIN" />}>
              <Route element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="alerts" element={<AdminAlerts />} />
              <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>

            {/* Student Routes */}
            <Route path="/student" element={<ProtectedRoute allowedRole="STUDENT" />}>
              <Route element={<StudentLayout />}>
              <Route index element={<StudentDashboard />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="tasks" element={<StudentTasks />} />
              <Route path="forums" element={<DiscussionForum />} />
              <Route path="referrals" element={<Referrals />} />
              <Route path="certificate" element={<CertificatePayment />} />
              </Route>
            </Route>
            
            {/* Public Routes */}
            <Route path="/verify" element={<CertificateVerification />} />
          </Routes>
        </AppLayout>
      </Router>
    </QueryClientProvider>
  );
};

export default App;
