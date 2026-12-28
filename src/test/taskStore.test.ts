import { beforeEach, describe, expect, it } from 'vitest';
import { useTaskStore } from '../store/taskStore';
import { makeTask } from './helpers';

// Before each test, start from the same two tasks.
beforeEach(() => {
    useTaskStore.setState({
        tasks: [makeTask({ id: '1', title: 'First' }), makeTask({ id: '2', title: 'Second' })],
        loading: false,
        loaded: true,
        error: '',
    });
});

describe('task store', () => {
    it('addTask puts the new task first', () => {
        useTaskStore.getState().addTask(makeTask({ id: '3', title: 'Third' }));
        const tasks = useTaskStore.getState().tasks;
        expect(tasks).toHaveLength(3);
        expect(tasks[0].title).toBe('Third');
    });

    it('updateTask changes only the matching task', () => {
        useTaskStore.getState().updateTask(makeTask({ id: '1', title: 'Changed' }));
        const tasks = useTaskStore.getState().tasks;
        expect(tasks[0].title).toBe('Changed');
        expect(tasks[1].title).toBe('Second');
    });

    it('deleteTask removes the task', () => {
        useTaskStore.getState().deleteTask('1');
        const tasks = useTaskStore.getState().tasks;
        expect(tasks).toHaveLength(1);
        expect(tasks[0].id).toBe('2');
    });

    it('completeTask sets the status to completed', () => {
        useTaskStore.getState().completeTask('2');
        expect(useTaskStore.getState().tasks[1].status).toBe('completed');
    });
});