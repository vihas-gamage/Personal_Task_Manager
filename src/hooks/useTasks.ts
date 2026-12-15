import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';

// A custom hook. It loads the tasks once and hands pages what they need.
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