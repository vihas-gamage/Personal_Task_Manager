import type { Task } from '../types/task';

// Lists we will use for dropdowns and counting.
export const categories = ['university', 'personal', 'work', 'health', 'finance', 'other'];
export const priorities = ['low', 'medium', 'high', 'urgent'];
export const statuses = ['pending', 'in-progress', 'completed'];

// Today's date as "YYYY-MM-DD", the same format as dueDate in tasks.json.
export function todayString(): string {
    return new Date().toLocaleDateString('en-CA');
}

// A task is overdue if it is not completed and its due date has passed.
export function isOverdue(task: Task): boolean {
    return task.status !== 'completed' && task.dueDate < todayString();
}
// Turns ['low', 'high'] into options for a dropdown: { value, label }.
export function makeOptions(values: string[]) {
    return values.map((value) => ({
        value: value,
        label: value.charAt(0).toUpperCase() + value.slice(1),
    }));
}