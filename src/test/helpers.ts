import type { Task } from '../types/task';

// Builds a task for tests. Anything you pass in replaces the default value.
export function makeTask(changes: Partial<Task> = {}): Task {
    return {
        id: '1',
        title: 'Test task',
        description: 'A test description',
        category: 'personal',
        priority: 'medium',
        status: 'pending',
        dueDate: '2099-01-01',
        createdAt: '2026-01-01',
        ...changes,
    };
}