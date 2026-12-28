
import { useState } from 'react';
import type { FormEvent } from 'react';

import type {
    Task,
    TaskCategory,
    TaskPriority,
    TaskStatus
} from '../../types/task';

import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';

import {
    categories,
    makeOptions,
    priorities,
    statuses,
    todayString
} from '../../utils/taskUtils';

// Form properties
interface TaskFormProps {
    initialTask?: Task;
    onSubmit: (task: Task) => void;
    onCancel: () => void;
}

function TaskForm(props: TaskFormProps) {
    const old = props.initialTask;

    const [title, setTitle] = useState(old ? old.title : '');
    const [description, setDescription] = useState(old ? old.description : '');

    const [category, setCategory] = useState<TaskCategory>(
        old ? old.category : 'university'
    );

    const [priority, setPriority] = useState<TaskPriority>(
        old ? old.priority : 'medium'
    );

    const [status, setStatus] = useState<TaskStatus>(
        old ? old.status : 'pending'
    );

    const [dueDate, setDueDate] = useState(old ? old.dueDate : '');
    const [notes, setNotes] = useState(old ? old.notes || '' : '');

    const [showErrors, setShowErrors] = useState(false);

    // Validation
    const errors: { [field: string]: string } = {};

    if (title.trim() === '') {
        errors.title = 'Title is required.';
    } else if (title.trim().length < 3) {
        errors.title = 'Title must be at least 3 characters.';
    } else if (title.trim().length > 60) {
        errors.title = 'Title must be 60 characters or less.';
    }

    if (description.trim().length < 10) {
        errors.description = 'Description must be at least 10 characters.';
    }

    if (dueDate === '') {
        errors.dueDate = 'Due date is required.';
    } else if (!old && dueDate < todayString()) {
        errors.dueDate = 'Due date cannot be in the past.';
    }

    const hasErrors = Object.keys(errors).length > 0;

    // Submit form
    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        if (hasErrors) {
            setShowErrors(true);
            return;
        }

        const task: Task = {
            id: old ? old.id : 't' + Date.now(),
            title: title.trim(),
            description: description.trim(),
            category: category,
            priority: priority,
            status: status,
            dueDate: dueDate,
            createdAt: old ? old.createdAt : todayString(),
            notes: notes.trim()
        };

        props.onSubmit(task);
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="card">

            <Input
                id="title"
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                error={showErrors ? errors.title : ''}
            />

            <div className="field">
                <label htmlFor="description">Description</label>

                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    aria-invalid={showErrors && errors.description ? true : false}
                    aria-describedby={
                        showErrors && errors.description
                            ? 'description-error'
                            : undefined
                    }
                />

                {showErrors && errors.description && (
                    <p id="description-error" className="error">
                        {errors.description}
                    </p>
                )}
            </div>

            <Select
                id="category"
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                options={makeOptions(categories)}
            />

            <Select
                id="priority"
                label="Priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                options={makeOptions(priorities)}
            />

            <Select
                id="status"
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                options={makeOptions(statuses)}
            />

            <Input
                id="dueDate"
                label="Due date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                error={showErrors ? errors.dueDate : ''}
            />

            <div className="field">
                <label htmlFor="notes">Notes (optional)</label>

                <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
            </div>

            <Button
                type="submit"
                text="Save"
                disabled={showErrors && hasErrors}
            />

            <Button
                type="button"
                text="Cancel"
                variant="secondary"
                onClick={props.onCancel}
            />

        </form>
    );
}

export default TaskForm;
