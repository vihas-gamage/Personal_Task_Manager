import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TaskForm from '../components/tasks/TaskForm';
import { makeTask } from './helpers';

describe('TaskForm', () => {
    it('shows validation errors when submitted empty', async () => {
        const onSubmit = vi.fn();
        render(<TaskForm onSubmit={onSubmit} onCancel={vi.fn()} />);

        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(screen.getByText('Title is required.')).toBeInTheDocument();
        expect(screen.getByText('Description must be at least 10 characters.')).toBeInTheDocument();
        expect(screen.getByText('Due date is required.')).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('validates title length and past due date for a new task', async () => {
        const onSubmit = vi.fn();
        render(<TaskForm onSubmit={onSubmit} onCancel={vi.fn()} />);

        await userEvent.type(screen.getByLabelText('Title'), 'Hi');
        await userEvent.type(screen.getByLabelText('Description'), 'A valid task description');
        await userEvent.type(screen.getByLabelText('Due date'), '2000-01-01');
        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(screen.getByText('Title must be at least 3 characters.')).toBeInTheDocument();
        expect(screen.getByText('Due date cannot be in the past.')).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('submits a valid new task', async () => {
        const onSubmit = vi.fn();
        render(<TaskForm onSubmit={onSubmit} onCancel={vi.fn()} />);

        await userEvent.type(screen.getByLabelText('Title'), '  Write unit tests  ');
        await userEvent.type(screen.getByLabelText('Description'), 'Add tests for the TaskForm component');
        await userEvent.selectOptions(screen.getByLabelText('Category'), 'work');
        await userEvent.selectOptions(screen.getByLabelText('Priority'), 'high');
        await userEvent.selectOptions(screen.getByLabelText('Status'), 'in-progress');
        await userEvent.type(screen.getByLabelText('Due date'), '2099-12-31');
        await userEvent.type(screen.getByLabelText('Notes (optional)'), 'Cover validation cases');
        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith(
            expect.objectContaining({
                title: 'Write unit tests',
                description: 'Add tests for the TaskForm component',
                category: 'work',
                priority: 'high',
                status: 'in-progress',
                dueDate: '2099-12-31',
                notes: 'Cover validation cases',
            })
        );
    });

    it('pre-fills fields when editing an existing task and preserves id and createdAt', async () => {
        const onSubmit = vi.fn();
        const existing = makeTask({
            id: 'task-42',
            title: 'Original title',
            description: 'Original task description',
            category: 'personal',
            priority: 'low',
            status: 'pending',
            dueDate: '2020-05-01',
            createdAt: '2020-04-01',
            notes: 'Old note',
        });

        render(<TaskForm initialTask={existing} onSubmit={onSubmit} onCancel={vi.fn()} />);

        const titleInput = screen.getByLabelText('Title');
        expect(titleInput).toHaveValue('Original title');
        expect(screen.getByLabelText('Description')).toHaveValue('Original task description');
        expect(screen.getByLabelText('Notes (optional)')).toHaveValue('Old note');

        await userEvent.clear(titleInput);
        await userEvent.type(titleInput, 'Updated title');
        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'task-42',
                title: 'Updated title',
                createdAt: '2020-04-01',
                dueDate: '2020-05-01',
            })
        );
    });

    it('calls onCancel when Cancel is clicked', async () => {
        const onCancel = vi.fn();
        render(<TaskForm onSubmit={vi.fn()} onCancel={onCancel} />);

        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

        expect(onCancel).toHaveBeenCalledTimes(1);
    });
});
