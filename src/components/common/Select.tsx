import type { ChangeEvent } from 'react';

// A reusable dropdown with a label.
interface SelectProps {
    id: string;
    label: string;
    value: string;
    onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
}

function Select(props: SelectProps) {
    return (
        <div className="field">
            <label htmlFor={props.id}>{props.label}</label>
            <select id={props.id} value={props.value} onChange={props.onChange}>
                {props.options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Select;