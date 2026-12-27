import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import Input from '../components/common/Input';
import PageState from '../components/common/PageState';
import TaskCard from '../components/tasks/TaskCard';
import { useCompleteTask, useTasks } from '../hooks/useTasks';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';
import { todayString } from '../utils/taskUtils';
import type { Task } from '../types/task';

function MyDay() {
    const { tasks, loading, error, loadTasks } = useTasks();
    const completeTask = useCompleteTask();
    const addTask = useTaskStore((state) => state.addTask);
    const showToast = useToastStore((state) => state.showToast);

    const [title, setTitle] = useState('');
    const [titleError, setTitleError] = useState('');

    const today = todayString();
    const todayTasks = tasks.filter((t) => t.dueDate === today);
    const pending = todayTasks.filter((t) => t.status !== 'completed');
    const done = todayTasks.filter((t) => t.status === 'completed');
    const percent = todayTasks.length === 0 ? 0 : Math.round((done.length / todayTasks.length) * 100);

    // Quick add: only a title is needed. The task is due today.
    function handleAdd(event: FormEvent) {
        event.preventDefault();
        if (title.trim().length < 3) {
            setTitleError('Title must be at least 3 characters.');
            return;
        }
        const task: Task = {
            id: 't' + Date.now(),
            title: title.trim(),
            description: 'Added from My Day.',
            category: 'personal',
            priority: 'medium',
            status: 'pending',
            dueDate: today,
            createdAt: today,
        };
        addTask(task);
        showToast('Task created.', 'success');
        setTitle('');
        setTitleError('');
    }

    return (
        <PageState loading={loading} error={error} onRetry={loadTasks}>
            <div>
                <h1>My Day</h1>
                <p>{new Date().toDateString()}</p>
                <p>Today's progress: {done.length} of {todayTasks.length} done ({percent}%)</p>
                <progress value={percent} max={100} aria-label="Today's progress" />

                <form onSubmit={handleAdd} noValidate className="card">
                    <Input id="quick-title" label="Quick add a task for today" value={title}
                           onChange={(e) => setTitle(e.target.value)} error={titleError} />
                    <Button type="submit" text="Add" />
                </form>

                <h2>Pending today</h2>
                {pending.length === 0 ? (
                    <EmptyState title="Nothing pending" message="No tasks are waiting for today." />
                ) : (
                    pending.map((task) => <TaskCard key={task.id} task={task} onComplete={completeTask} />)
                )}

                <h2>Completed today</h2>
                {done.length === 0 ? (
                    <EmptyState title="Nothing completed yet" message="Finish a task and it will show here." />
                ) : (
                    done.map((task) => <TaskCard key={task.id} task={task} />)
                )}
            </div>
        </PageState>
    );
}

export default MyDay;