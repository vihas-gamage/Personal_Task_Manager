import { Link } from 'react-router-dom';
import type { Task } from '../../types/task';
import Badge from '../common/Badge';
import { isOverdue } from '../../utils/taskUtils';

interface TaskCardProps {
    task: Task;
}

function TaskCard(props: TaskCardProps) {
    const task = props.task;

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
        </article>
    );
}

export default TaskCard;