import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import Input from '../components/common/Input';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Select from '../components/common/Select';
import TaskCard from '../components/tasks/TaskCard';
import { useTasks } from '../hooks/useTasks';
import { categories, makeOptions, priorities, priorityOrder, statuses } from '../utils/taskUtils';

// Options for the "Sort by" dropdown.
const sortOptions = [
    { value: 'due-asc', label: 'Due date (earliest first)' },
    { value: 'due-desc', label: 'Due date (latest first)' },
    { value: 'priority-high', label: 'Priority (highest first)' },
    { value: 'priority-low', label: 'Priority (lowest first)' },
];

function Tasks() {
    const { tasks, loading, error, loadTasks } = useTasks();

    const location = useLocation();
    const state = location.state as { message?: string } | null;

    // NEW: what the user typed or chose. Local state, because only this page needs it.
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');
    const [priority, setPriority] = useState('all');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('due-asc');

    if (loading) {
        return <LoadingSpinner />;
    }
    if (error) {
        return (
            <div>
                <p className="error" role="alert">{error}</p>
                <Button text="Try again" onClick={loadTasks} />
            </div>
        );
    }

    // NEW: search by title, then apply each filter. A task must pass ALL of them.
    let list = tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
    if (status !== 'all') {
        list = list.filter((t) => t.status === status);
    }
    if (priority !== 'all') {
        list = list.filter((t) => t.priority === priority);
    }
    if (category !== 'all') {
        list = list.filter((t) => t.category === category);
    }

    // NEW: sort a copy of the list, so the original stays the same.
    list = [...list];
    if (sort === 'due-asc') {
        list.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    } else if (sort === 'due-desc') {
        list.sort((a, b) => b.dueDate.localeCompare(a.dueDate));
    } else if (sort === 'priority-high') {
        list.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    } else if (sort === 'priority-low') {
        list.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }

    return (
        <div>
            <h1>All Tasks</h1>
            {state && state.message && <p role="status" className="success">{state.message}</p>}
            <Link to="/tasks/new" className="btn btn-primary">+ New Task</Link>

            <div className="filters">
                <Input id="search" label="Search by title" value={search}
                       onChange={(e) => setSearch(e.target.value)} />
                <Select id="f-status" label="Status" value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        options={[{ value: 'all', label: 'All' }, ...makeOptions(statuses)]} />
                <Select id="f-priority" label="Priority" value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        options={[{ value: 'all', label: 'All' }, ...makeOptions(priorities)]} />
                <Select id="f-category" label="Category" value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        options={[{ value: 'all', label: 'All' }, ...makeOptions(categories)]} />
                <Select id="f-sort" label="Sort by" value={sort}
                        onChange={(e) => setSort(e.target.value)} options={sortOptions} />
            </div>

            {list.length === 0 ? (
                <EmptyState title="No tasks found" message="Try changing your search or filters, or add a new task." />
            ) : (
                list.map((task) => <TaskCard key={task.id} task={task} />)
            )}
        </div>
    );
}

export default Tasks;