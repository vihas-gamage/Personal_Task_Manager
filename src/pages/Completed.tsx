import EmptyState from '../components/common/EmptyState';
import PageState from '../components/common/PageState';
import TaskCard from '../components/tasks/TaskCard';
import { useTasks } from '../hooks/useTasks';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';

function Completed() {
    const { tasks, loading, error, loadTasks } = useTasks();
    const reopenTask = useTaskStore((state) => state.reopenTask);
    const showToast = useToastStore((state) => state.showToast);

    const completed = tasks.filter((t) => t.status === 'completed');

    function handleReopen(id: string) {
        reopenTask(id);
        showToast('Task reopened.', 'success');
    }

    return (
        <PageState loading={loading} error={error} onRetry={loadTasks}>
            <div>
                <h1>Completed</h1>
                {completed.length === 0 ? (
                    <EmptyState title="Nothing completed yet" message="Completed tasks will appear here." />
                ) : (
                    completed.map((task) => <TaskCard key={task.id} task={task} onReopen={handleReopen} />)
                )}
            </div>
        </PageState>
    );
}

export default Completed;