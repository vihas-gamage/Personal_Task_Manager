import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import Dashboard from '../pages/Dashboard';
import Tasks from '../pages/Tasks';
import { useTaskStore } from '../store/taskStore';
import { makeTask } from './helpers';

// Put three known tasks in the store. loaded: true means "do not fetch".
beforeEach(() => {
    useTaskStore.setState({
        tasks: [
            makeTask({ id: '1', title: 'Buy milk', status: 'completed' }),
            makeTask({ id: '2', title: 'Read book', status: 'pending' }),
            makeTask({ id: '3', title: 'Pay bill', status: 'pending' }),
        ],
        loading: false,
        loaded: true,
        error: '',
    });
});

describe('Dashboard', () => {
    it('shows statistics calculated from the tasks', () => {
        render(<MemoryRouter><Dashboard /></MemoryRouter>);

        expect(screen.getByText('Total Tasks').parentElement).toHaveTextContent('3');
        expect(screen.getByText('33%')).toBeInTheDocument(); // 1 of 3 completed
    });
});

describe('Tasks page', () => {
    it('shows every task, then filters by search text', async () => {
        render(<MemoryRouter><Tasks /></MemoryRouter>);
        expect(screen.getByText('Buy milk')).toBeInTheDocument();
        expect(screen.getByText('Read book')).toBeInTheDocument();

        await userEvent.type(screen.getByLabelText('Search by title'), 'milk');

        expect(screen.getByText('Buy milk')).toBeInTheDocument();
        expect(screen.queryByText('Read book')).not.toBeInTheDocument();
    });

    it('filters by status', async () => {
        render(<MemoryRouter><Tasks /></MemoryRouter>);

        await userEvent.selectOptions(screen.getByLabelText('Status'), 'completed');

        expect(screen.getByText('Buy milk')).toBeInTheDocument();
        expect(screen.queryByText('Pay bill')).not.toBeInTheDocument();
    });

    it('shows an empty state when nothing matches', async () => {
        render(<MemoryRouter><Tasks /></MemoryRouter>);

        await userEvent.type(screen.getByLabelText('Search by title'), 'zzzz');

        expect(screen.getByText('No tasks found')).toBeInTheDocument();
    });
});