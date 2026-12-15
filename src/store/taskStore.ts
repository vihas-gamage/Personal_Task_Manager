
import { create } from 'zustand';
import type { Task } from '../types/task';
import { getTasks } from '../services/taskService';

// This describes everything the store holds and the actions it has.
interface TaskState {
    tasks: Task[];
    loading: boolean;
    loaded: boolean;
    error: string;
    loadTasks: () => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    loading: true,
    loaded: false,
    error: '',

    loadTasks: async () => {
        // If we already loaded the tasks, do nothing.
        if (get().loaded) return;

        set({ loading: true, error: '' });

        try {
            const tasks = await getTasks();
            set({ tasks: tasks, loading: false, loaded: true });
        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : 'Something went wrong.';

            set({ error: message, loading: false });
        }
    },
}));
