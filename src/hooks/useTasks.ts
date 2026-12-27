import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';

// Loads the tasks once and hands pages what they need.
export function useTasks() {
    const tasks = useTaskStore((state) => state.tasks);
    const loading = useTaskStore((state) => state.loading);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    return { tasks, loading, error, loadTasks };
}

// The same, but also finds one task by its id.
export function useTaskById(id: string | undefined) {
    const { tasks, loading, error, loadTasks } = useTasks();
    const task = tasks.find((t) => t.id === id);
    return { task, loading, error, loadTasks };
}

// NEW: completes a task AND shows a toast. Many pages use this.
export function useCompleteTask() {
    const completeTask = useTaskStore((state) => state.completeTask);
    const showToast = useToastStore((state) => state.showToast);

    return (id: string) => {
        completeTask(id);
        showToast('Task marked as completed.', 'success');
    };
}