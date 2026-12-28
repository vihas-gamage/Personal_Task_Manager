import { Link } from 'react-router-dom';
import type { Task } from '../../types/task';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { isOverdue } from '../../utils/taskUtils';

interface TaskCardProps {
    task: Task;
    onComplete?: (id: string) => void;
    onReopen?: (id: string) => void;
}

function TaskCard(props: TaskCardProps) {
    const task = props.task;
    const onComplete = props.onComplete;
    const onReopen = props.onReopen;

    return (
        <article className="card">
            <h2>
                <Link to={'/tasks/' + task.id}>{task.title}</Link>
            </h2>
            <p>{task.description}</p>
            <Badge value={task.priority} />
            <Badge value={task.status} />
            {isOverdue(task) && <Badge value="overdue" />}
            <p>Due: {task.dueDate}</p>

            {onComplete && task.status !== 'completed' && (
                <Button
                    text="Mark completed"
                    ariaLabel={'Mark completed: ' + task.title}
                    variant="secondary"
                    onClick={() => onComplete(task.id)}
                />
            )}
            {onReopen && task.status === 'completed' && (
                <Button
                    text="Reopen"
                    ariaLabel={'Reopen: ' + task.title}
                    variant="secondary"
                    onClick={() => onReopen(task.id)}
                />
            )}
        </article>
    );
}

export default TaskCard;