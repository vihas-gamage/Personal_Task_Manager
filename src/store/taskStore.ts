import { create } from 'zustand';
import type { Task, TaskStatus } from '../types/task';
import { getTasks } from '../services/taskService';

interface TaskState {
    tasks: Task[];
    loading: boolean;
    loaded: boolean;
    error: string;
    loadTasks: () => Promise<void>;
    addTask: (task: Task) => void;
    updateTask: (task: Task) => void;
    deleteTask: (id: string) => void;
    completeTask: (id: string) => void;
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

    addTask: (task) => {
        set({ tasks: [task, ...get().tasks] });
    },

    // NEW: replace the task that has the same id with the edited one.
    updateTask: (updated) => {
        const newList = get().tasks.map((task) => {
            if (task.id === updated.id) {
                return updated;
            }
            return task;
        });
        set({ tasks: newList });
    },

    // NEW: keep every task except the one we delete.
    deleteTask: (id) => {
        const newList = get().tasks.filter((task) => task.id !== id);
        set({ tasks: newList });
    },

    // NEW: change one task's status to "completed".
    completeTask: (id) => {
        const completed: TaskStatus = 'completed';
        const newList = get().tasks.map((task) => {
            if (task.id === id) {
                return { ...task, status: completed };
            }
            return task;
        });
        set({ tasks: newList });
    },
}));