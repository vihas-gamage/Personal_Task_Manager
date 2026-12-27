
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';
import StatCard from '../components/dashboard/StatCard';
import TaskCard from '../components/tasks/TaskCard';

import { useCompleteTask, useTasks } from '../hooks/useTasks';

import {
    categories,
    isOverdue,
    priorities,
    todayString,
} from '../utils/taskUtils';

import type { Task } from '../types/task';
import { Link } from 'react-router-dom';

// A heading with a list of task cards. Used four times below.
interface TaskSectionProps {
    title: string;
    tasks: Task[];
}

function TaskSection(props: TaskSectionProps) {
    const completeTask = useCompleteTask();

    return (
        <section>
            <h2>{props.title}</h2>

            {props.tasks.length === 0 ? (
                <EmptyState
                    title="Nothing here"
                    message="No tasks in this section."
                />
            ) : (
                props.tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onComplete={completeTask}
                    />
                ))
            )}
        </section>
    );
}

function Dashboard() {
    const { tasks, loading, error, loadTasks } = useTasks();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <div>
                <p className="error" role="alert">
                    {error}
                </p>

                <Button
                    text="Try again"
                    onClick={loadTasks}
                />
            </div>
        );
    }

    // All numbers are calculated from the real task data.
    const today = todayString();

    const total = tasks.length;

    const completed = tasks.filter(
        (t) => t.status === 'completed'
    ).length;

    const pending = tasks.filter(
        (t) => t.status === 'pending'
    ).length;

    const overdue = tasks.filter(
        (t) => isOverdue(t)
    ).length;

    const percent = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const todayTasks = tasks.filter(
        (t) => t.dueDate === today
    );

    const upcoming = tasks
        .filter(
            (t) => t.status !== 'completed' && t.dueDate >= today
        )
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 3);

    const highPriority = tasks.filter(
        (t) =>
            (t.priority === 'high' || t.priority === 'urgent') &&
            t.status !== 'completed'
    );

    const recent = [...tasks]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 3);

    return (
        <div>
            <h1>Dashboard</h1>

            <p>
                Welcome back! Today is {new Date().toDateString()}.
            </p>

            <Link to="/tasks/new" className="btn btn-primary">
                + Add Task
            </Link>

            <div className="stats">
                <StatCard label="Total Tasks" value={total} />
                <StatCard label="Completed" value={completed} />
                <StatCard label="Pending" value={pending} />
                <StatCard label="Overdue" value={overdue} />
                <StatCard label="Completion" value={percent + '%'} />
            </div>

            <progress
                value={percent}
                max={100}
                aria-label="Completion percentage"
            />

            <div className="card">
                <h2>Priority distribution</h2>

                <ul>
                    {priorities.map((p) => (
                        <li key={p}>
                            {p}: {tasks.filter((t) => t.priority === p).length}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="card">
                <h2>Category distribution</h2>

                <ul>
                    {categories.map((c) => (
                        <li key={c}>
                            {c}: {tasks.filter((t) => t.category === c).length}
                        </li>
                    ))}
                </ul>
            </div>

            <TaskSection
                title="Today's Tasks"
                tasks={todayTasks}
            />

            <TaskSection
                title="Upcoming Deadlines"
                tasks={upcoming}
            />

            <TaskSection
                title="High Priority Tasks"
                tasks={highPriority}
            />

            <TaskSection
                title="Recent Tasks"
                tasks={recent}
            />
        </div>
    );
}

export default Dashboard;
