
import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, name: string) => void;
  register: (user: User) => void;
  logout: () => void;
}

// This is a mock in-memory user store.
// In a real application, this would be a database.
const users: User[] = [];

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: (email, name) => {
    // This mock login function assumes validation is successful.
    // It finds a registered user or creates a session for a new one.
    let userToLogin = users.find(u => u.email === email);
    if (!userToLogin) {
      userToLogin = { email, name };
    }
    set({ isAuthenticated: true, user: userToLogin });
  },
  register: (newUser) => {
    // This mock register function adds a user if they don't exist.
    if (!users.some(u => u.email === newUser.email)) {
        users.push(newUser);
    }
  },
  logout: () => {
    set({ isAuthenticated: false, user: null });
  },
}));
