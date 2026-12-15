import { create } from 'zustand';
import type { Task } from '../types/task';
import { getTasks } from '../services/taskService';

interface TaskState {
    tasks: Task[];
    loading: boolean;
    loaded: boolean;
    error: string;
    loadTasks: () => Promise<void>;
    addTask: (task: Task) => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    loading: true,
    loaded: false,
    error: '',

    loadTasks: async () => {
        if (get().loaded) return;

        set({ loading: true, error: '' });
        try {
            const tasks = await getTasks();
            set({ tasks: tasks, loading: false, loaded: true });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Something went wrong.';
            set({ error: message, loading: false });
        }
    },

    // NEW: put the new task at the start of the list.
    addTask: (task) => {
        set({ tasks: [task, ...get().tasks] });
    },
}));