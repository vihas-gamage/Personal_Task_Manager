import EmptyState from '../components/common/EmptyState';
import PageState from '../components/common/PageState';
import TaskCard from '../components/tasks/TaskCard';
import { useCompleteTask, useTasks } from '../hooks/useTasks';
import { daysUntil, todayString } from '../utils/taskUtils';

function Upcoming() {
    const { tasks, loading, error, loadTasks } = useTasks();
    const completeTask = useCompleteTask();

    // Future tasks that are not finished, earliest deadline first.
    const today = todayString();
    const upcoming = tasks
        .filter((t) => t.status !== 'completed' && t.dueDate > today)
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    const urgentCount = upcoming.filter((t) => t.priority === 'high' || t.priority === 'urgent').length;

    return (
        <PageState loading={loading} error={error} onRetry={loadTasks}>
            <div>
                <h1>Upcoming</h1>
                <p>{upcoming.length} upcoming tasks, {urgentCount} of them high priority.</p>

                {upcoming.length === 0 ? (
                    <EmptyState title="No upcoming tasks" message="Tasks due in the future will appear here." />
                ) : (
                    upcoming.map((task) => {
                        const days = daysUntil(task.dueDate);
                        return (
                            <div key={task.id}>
                                <p><strong>{days === 1 ? 'Tomorrow' : 'In ' + days + ' days'}</strong></p>
                                <TaskCard task={task} onComplete={completeTask} />
                            </div>
                        );
                    })
                )}
            </div>
        </PageState>
    );
}

export default Upcoming;