import { describe, expect, it } from 'vitest';
import { isOverdue } from '../utils/taskUtils';
import { makeTask } from './helpers';

describe('isOverdue', () => {
    it('is true for a pending task with a past due date', () => {
        const task = makeTask({ status: 'pending', dueDate: '2000-01-01' });
        expect(isOverdue(task)).toBe(true);
    });

    it('is false for a completed task, even if the date has passed', () => {
        const task = makeTask({ status: 'completed', dueDate: '2000-01-01' });
        expect(isOverdue(task)).toBe(false);
    });

    it('is false when the due date is in the future', () => {
        const task = makeTask({ dueDate: '2099-01-01' });
        expect(isOverdue(task)).toBe(false);
    });
});