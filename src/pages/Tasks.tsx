import { Link, useLocation } from 'react-router-dom';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';
import TaskCard from '../components/tasks/TaskCard';
import { useTasks } from '../hooks/useTasks';

function Tasks() {
    const { tasks, loading, error, loadTasks } = useTasks();

    // A message sent from another page, such as "Task created."
    const location = useLocation();
    const state = location.state as { message?: string } | null;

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

    return (
        <div>
            <h1>All Tasks</h1>
            {state && state.message && <p role="status" className="success">{state.message}</p>}
            <Link to="/tasks/new" className="btn btn-primary">+ New Task</Link>

            {tasks.length === 0 ? (
                <EmptyState title="No tasks found" message="Add a new task to get started." />
            ) : (
                tasks.map((task) => <TaskCard key={task.id} task={task} />)
            )}
        </div>
    );
}

export default Tasks;