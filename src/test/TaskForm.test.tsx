import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TaskForm from '../components/tasks/TaskForm';

describe('TaskForm validation', () => {
    it('shows errors and does not submit an empty form', async () => {
        const onSubmit = vi.fn(); // a spy: it remembers if it was called
        render(<TaskForm onSubmit={onSubmit} onCancel={() => {}} />);

        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(screen.getByText('Title is required.')).toBeInTheDocument();
        expect(screen.getByText('Description must be at least 10 characters.')).toBeInTheDocument();
        expect(screen.getByText('Due date is required.')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('submits the task when everything is valid', async () => {
        const onSubmit = vi.fn();
        render(<TaskForm onSubmit={onSubmit} onCancel={() => {}} />);

        await userEvent.type(screen.getByLabelText('Title'), 'Buy groceries');
        await userEvent.type(screen.getByLabelText('Description'), 'Rice, eggs and vegetables');
        fireEvent.change(screen.getByLabelText('Due date'), { target: { value: '2099-01-01' } });
        await userEvent.click(screen.getByRole('button', { name: 'Save' }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit.mock.calls[0][0].title).toBe('Buy groceries');
    });
});