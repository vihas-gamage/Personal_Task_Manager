import { Link, useNavigate, useParams } from 'react-router-dom';
import LoadingSpinner from '../components/common/LoadingSpinner';
import TaskForm from '../components/tasks/TaskForm';
import { useTaskById } from '../hooks/useTasks';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../types/task';

function EditTask() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { task, loading, error } = useTaskById(id);
    const updateTask = useTaskStore((state) => state.updateTask);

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
                <Link to="/tasks">Back to tasks</Link>
            </div>
        );
    }

    function handleSubmit(updated: Task) {
        updateTask(updated);
        navigate('/tasks', { state: { message: 'Task updated.' } });
    }

    return (
        <div>
            <h1>Edit Task</h1>
            {/* initialTask fills the form with the existing values */}
            <TaskForm
                initialTask={task}
                onSubmit={handleSubmit}
                onCancel={() => navigate('/tasks/' + task.id)}
            />
        </div>
    );
}

export default EditTask;