import type { Task } from '../types/task';

// BASE_URL is "/" in development and changes automatically on GitHub Pages.
const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;

export async function getTasks(): Promise<Task[]> {
    let response: Response;
    try {
        response = await fetch(TASKS_URL);
    } catch {
        throw new Error('Could not load tasks. Please check your connection.');
    }

    if (!response.ok) {
        throw new Error(`Could not load tasks (status ${response.status}).`);
    }

    let data: unknown;
    try {
        data = await response.json();
    } catch {
        throw new Error('Task data is not valid JSON.');
    }

    if (!Array.isArray(data)) {
        throw new Error('Task data is not in the expected format.');
    }
    return data as Task[];
}

export async function getTaskById(id: string): Promise<Task | undefined> {
    const tasks = await getTasks();
    return tasks.find((task) => task.id === id);
}
