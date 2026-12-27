import { create } from 'zustand';

type ToastType = 'success' | 'error';

interface ToastState {
    message: string;
    type: ToastType;
    showToast: (message: string, type: ToastType) => void;
    hideToast: () => void;
}

// Remembers the timer, so a new message cancels the old timer.
let timer: number | undefined;

export const useToastStore = create<ToastState>((set) => ({
    message: '',
    type: 'success',

    showToast: (message, type) => {
        clearTimeout(timer);
        set({ message: message, type: type });
        // Hide the message after 3.5 seconds.
        timer = window.setTimeout(() => set({ message: '' }), 3500);
    },

    hideToast: () => set({ message: '' }),
}));