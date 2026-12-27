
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
    reopenTask: (id: string) => void;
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

            set({
                tasks,
                loading: false,
                loaded: true,
            });
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : 'Something went wrong.';

            set({
                error: message,
                loading: false,
            });
        }
    },

    addTask: (task) => {
        set({ tasks: [task, ...get().tasks] });
    },

    updateTask: (updated) => {
        const newList = get().tasks.map((task) =>
            task.id === updated.id ? updated : task
        );

        set({ tasks: newList });
    },

    deleteTask: (id) => {
        const newList = get().tasks.filter(
            (task) => task.id !== id
        );

        set({ tasks: newList });
    },

    completeTask: (id) => {
        const completed: TaskStatus = 'completed';

        const newList = get().tasks.map((task) =>
            task.id === id
                ? { ...task, status: completed }
                : task
        );

        set({ tasks: newList });
    },

    reopenTask: (id) => {
        const pending: TaskStatus = 'pending';

        const newList = get().tasks.map((task) =>
            task.id === id
                ? { ...task, status: pending }
                : task
        );

        set({ tasks: newList });
    },
}));
