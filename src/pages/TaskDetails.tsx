import { Link, useParams } from 'react-router-dom';
import Badge from '../components/common/Badge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useTaskById } from '../hooks/useTasks';

function TaskDetails() {
    const { id } = useParams(); // the :id from the address
    const { task, loading, error } = useTaskById(id);

    if (loading) {
        return <LoadingSpinner />;
    }
    if (error) {
        return <p className="error" role="alert">{error}</p>;
    }
    if (!task) {
        return (
            <div>
                <h1>Task not found</h1>
                <p>This task does not exist.</p>
                <Link to="/tasks">Back to tasks</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>{task.title}</h1>
            <p>{task.description}</p>
            <Badge value={task.priority} />
            <Badge value={task.status} />
            <p>Category: {task.category}</p>
            <p>Due: {task.dueDate}</p>
            <p>Created: {task.createdAt}</p>
            {task.notes && <p>Notes: {task.notes}</p>}
            <Link to="/tasks">Back to tasks</Link>
        </div>
    );
}

export default TaskDetails;