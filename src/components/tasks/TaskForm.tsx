import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Task, TaskCategory, TaskPriority, TaskStatus } from '../../types/task';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';
import { categories, makeOptions, priorities, statuses, todayString } from '../../utils/taskUtils';

// One form for creating AND editing a task (editing comes on Day 13).
interface TaskFormProps {
    initialTask?: Task;
    onSubmit: (task: Task) => void;
    onCancel: () => void;
}

function TaskForm(props: TaskFormProps) {
    const old = props.initialTask;

    // Each input has its own state. This is what "controlled input" means.
    const [title, setTitle] = useState(old ? old.title : '');
    const [description, setDescription] = useState(old ? old.description : '');
    const [category, setCategory] = useState(old ? old.category : 'university');
    const [priority, setPriority] = useState(old ? old.priority : 'medium');
    const [status, setStatus] = useState(old ? old.status : 'pending');
    const [dueDate, setDueDate] = useState(old ? old.dueDate : '');
    const [notes, setNotes] = useState(old && old.notes ? old.notes : '');

    function handleSubmit(event: FormEvent) {
        event.preventDefault(); // stop the page from reloading

        const task: Task = {
            id: old ? old.id : 't' + Date.now(), // a unique id for new tasks
            title: title.trim(),
            description: description.trim(),
            category: category as TaskCategory,
            priority: priority as TaskPriority,
            status: status as TaskStatus,
            dueDate: dueDate,
            createdAt: old ? old.createdAt : todayString(),
            notes: notes.trim(),
        };
        props.onSubmit(task);
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="card">
            <Input id="title" label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />

            <div className="field">
                <label htmlFor="description">Description</label>
                <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <Select id="category" label="Category" value={category}
                    onChange={(e) => setCategory(e.target.value as TaskCategory)} options={makeOptions(categories)} />
            <Select id="priority" label="Priority" value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)} options={makeOptions(priorities)} />
            <Select id="status" label="Status" value={status}
                    onChange={(e) => setStatus(e.target.value as TaskStatus)} options={makeOptions(statuses)} />

            <Input id="dueDate" label="Due date" type="date" value={dueDate}
                   onChange={(e) => setDueDate(e.target.value)} />

            <div className="field">
                <label htmlFor="notes">Notes (optional)</label>
                <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <Button type="submit" text="Save" />
            <Button text="Cancel" variant="secondary" onClick={props.onCancel} />
        </form>
    );
}

export default TaskForm;