import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../types/task';

function CreateTask() {
    const navigate = useNavigate();
    const addTask = useTaskStore((state) => state.addTask);

    function handleSubmit(task: Task) {
        addTask(task);
        // Go to the list and send a success message with us.
        navigate('/tasks', { state: { message: 'Task created.' } });
    }

    return (
        <div>
            <h1>New Task</h1>
            <TaskForm onSubmit={handleSubmit} onCancel={() => navigate('/tasks')} />
        </div>
    );
}

export default CreateTask;