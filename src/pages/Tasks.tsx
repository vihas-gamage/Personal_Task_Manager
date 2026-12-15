import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';
import TaskCard from '../components/tasks/TaskCard';
import { useTasks } from '../hooks/useTasks';

function Tasks() {
    const { tasks, loading, error, loadTasks } = useTasks();

    // 1. Still loading
    if (loading) {
        return <LoadingSpinner />;
    }

    // 2. Something went wrong
    if (error) {
        return (
            <div>
                <p className="error" role="alert">{error}</p>
                <Button text="Try again" onClick={loadTasks} />
            </div>
        );
    }

    // 3. Loaded, but no tasks
    if (tasks.length === 0) {
        return <EmptyState title="No tasks found" message="Add a new task to get started." />;
    }

    // 4. Success: show the tasks
    return (
        <div>
            <h1>All Tasks</h1>
            {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
}

export default Tasks;