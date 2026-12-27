import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';
import type { Task } from '../types/task';

function CreateTask() {
    const navigate = useNavigate();
    const addTask = useTaskStore((state) => state.addTask);
    const showToast = useToastStore((state) => state.showToast);

    function handleSubmit(task: Task) {
        addTask(task);
        showToast('Task created.', 'success');
        navigate('/tasks');
    }

    return (
        <div>
            <h1>New Task</h1>
            <TaskForm onSubmit={handleSubmit} onCancel={() => navigate('/tasks')} />
        </div>
    );
}

export default CreateTask;