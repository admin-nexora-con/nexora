import { create } from 'zustand';
import { jwtDecode } from 'jwt-decode';

interface User {
  id?: string | number;
  email: string;
  role: string;
  firstName?: string;
  lastName?: string;
  domain?: string;
  internshipPeriod?: string;
  collegeName?: string;
  profileCompletionPercentage?: number;
  assignmentLink?: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user?: User) => void;
  logout: () => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  login: (token: string, user?: User) => {
    localStorage.setItem('Nexora_jwt', token);
    
    let decodedUser: User;
    if (user) {
      decodedUser = user;
      localStorage.setItem('Nexora_user', JSON.stringify(user));
    } else {
      try {
        const decoded: any = jwtDecode(token);
        decodedUser = {
          email: decoded.sub || '',
          role: 'STUDENT', // fallback
          firstName: 'Student',
          lastName: ''
        };
      } catch (e) {
        console.error('Invalid token format');
        return;
      }
    }
    
    set({ token, user: decodedUser, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('Nexora_jwt');
    localStorage.removeItem('Nexora_user');
    set({ token: null, user: null, isAuthenticated: false });
  },

  initialize: () => {
    const token = localStorage.getItem('Nexora_jwt');
    const storedUser = localStorage.getItem('Nexora_user');
    
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          localStorage.removeItem('Nexora_jwt');
          localStorage.removeItem('Nexora_user');
        } else {
          let user: User = storedUser ? JSON.parse(storedUser) : {
            email: decoded.sub || '',
            role: 'STUDENT',
            firstName: 'Student',
            lastName: ''
          };
          set({ token, user, isAuthenticated: true });
        }
      } catch (e) {
        localStorage.removeItem('Nexora_jwt');
        localStorage.removeItem('Nexora_user');
      }
    }
  },
}));
