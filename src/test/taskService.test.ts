import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTaskById, getTasks } from '../services/taskService';
import { makeTask } from './helpers';

const sampleTasks = [
    makeTask({ id: '1', title: 'First' }),
    makeTask({ id: '2', title: 'Second' }),
];

// Replace the real fetch() with a fake one that returns what we choose.
function mockFetch(ok: boolean, data: unknown) {
    vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue({ ok: ok, status: ok ? 200 : 500, json: async () => data })
    );
}

afterEach(() => {
    vi.unstubAllGlobals(); // put the real fetch back
});

describe('taskService', () => {
    it('getTasks returns the tasks from the JSON file', async () => {
        mockFetch(true, sampleTasks);
        const tasks = await getTasks();
        expect(tasks).toHaveLength(2);
        expect(tasks[0].title).toBe('First');
    });

    it('getTasks throws a clear error when the request fails', async () => {
        mockFetch(false, []);
        await expect(getTasks()).rejects.toThrow('Could not load tasks');
    });

    it('getTaskById finds the matching task', async () => {
        mockFetch(true, sampleTasks);
        const task = await getTaskById('2');
        expect(task?.title).toBe('Second');
    });

    it('getTaskById returns undefined for an unknown id', async () => {
        mockFetch(true, sampleTasks);
        const task = await getTaskById('999');
        expect(task).toBeUndefined();
    });
});