import { create } from 'zustand';
import type { User } from '../types/auth';

// SIMULATED login for coursework only. There is no real security here.
const demoUser: User = { name: 'Demo User', email: 'demo@taskflow.com' };
const demoPassword = 'Demo1234';
const TOKEN_KEY = 'taskflow-token';

interface AuthState {
    user: User | null;
    token: string;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

// If we logged in earlier in this browser tab, the token is still saved.
const savedToken = sessionStorage.getItem(TOKEN_KEY) || '';

export const useAuthStore = create<AuthState>((set) => ({
    token: savedToken,
    user: savedToken ? demoUser : null,

    login: async (email, password) => {
        // Pretend we are waiting for a server (so we can show a loading state).
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (email === demoUser.email && password === demoPassword) {
            const token = 'demo-token-' + Date.now(); // a fake token
            sessionStorage.setItem(TOKEN_KEY, token);
            set({ token: token, user: demoUser });
            return true; // success
        }
        return false; // wrong email or password
    },

    logout: () => {
        sessionStorage.removeItem(TOKEN_KEY);
        set({ token: '', user: null });
    },
}));