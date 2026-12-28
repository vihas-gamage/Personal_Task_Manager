import type { ChangeEvent } from 'react';

// A reusable input with a label and an error message.
interface InputProps {
    id: string;
    label: string;
    value: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    error?: string;
}

function Input(props: InputProps) {
    const errorId = props.id + '-error';

    return (
        <div className="field">
            <label htmlFor={props.id}>{props.label}</label>
            <input
                id={props.id}
                type={props.type || 'text'}
                value={props.value}
                onChange={props.onChange}
                aria-invalid={props.error ? true : false}
                aria-describedby={props.error ? errorId : undefined}
            />
            {props.error && <p id={errorId} className="error">{props.error}</p>}
        </div>
    );
}

export default Input;