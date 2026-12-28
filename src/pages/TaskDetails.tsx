
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import ConfirmDialog from '../components/common/ConfirmDialog';
import LoadingSpinner from '../components/common/LoadingSpinner';

import { useCompleteTask, useTaskById } from '../hooks/useTasks';
import { useToastStore } from '../store/toastStore';
import { useTaskStore } from '../store/taskStore';

function TaskDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { task, loading, error } = useTaskById(id);

    const deleteTask = useTaskStore((state) => state.deleteTask);
    const completeTask = useCompleteTask();
    const showToast = useToastStore((state) => state.showToast);

    const [showConfirm, setShowConfirm] = useState(false);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <p className="error" role="alert">
                {error}
            </p>
        );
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

    function handleDelete() {
        if (!task) return;

        deleteTask(task.id);

        showToast('Task deleted.', 'success');
        navigate('/tasks');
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

            <div className="actions">
                <Link
                    to={'/tasks/' + task.id + '/edit'}
                    className="btn btn-secondary"
                >
                    Edit
                </Link>

                {task.status !== 'completed' && (
                    <Button
                        text="Mark completed"
                        onClick={() => completeTask(task.id)}
                    />
                )}

                <Button
                    text="Delete"
                    variant="secondary"
                    onClick={() => setShowConfirm(true)}
                />

                <Link to="/tasks">Back to tasks</Link>
            </div>

            {showConfirm && (
                <ConfirmDialog
                    title="Delete task?"
                    message={
                        'Delete "' +
                        task.title +
                        '"? This cannot be undone.'
                    }
                    onConfirm={handleDelete}
                    onCancel={() => setShowConfirm(false)}
                />
            )}
        </div>
    );
}

export default TaskDetails;
