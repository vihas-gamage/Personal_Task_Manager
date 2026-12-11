import type { Task } from '../types/task';

// Where the task data file is. BASE_URL also works later on GitHub Pages.
const TASKS_URL = import.meta.env.BASE_URL + 'data/tasks.json';

// Get all tasks from the JSON file.
export async function getTasks(): Promise<Task[]> {
  try {
    const response = await fetch(TASKS_URL);

    if (!response.ok) {
      throw new Error('Bad response: ' + response.status);
    }

    const tasks: Task[] = await response.json();
    return tasks;
  } catch (error) {
    // Any problem (no network, missing file, bad JSON) ends up here.
    throw new Error('Could not load tasks. Please try again.');
  }
}

// Get one task by its id. Returns undefined if it does not exist.
export async function getTaskById(id: string): Promise<Task | undefined> {
  const tasks = await getTasks();
  return tasks.find((task) => task.id === id);
}
