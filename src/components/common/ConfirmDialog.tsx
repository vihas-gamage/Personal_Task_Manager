import { useEffect, useRef } from 'react';
import Button from './Button';

// A pop-up that asks "are you sure?". Works with the keyboard.
interface ConfirmDialogProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmDialog(props: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        // Remember what had focus, so we can give it back when the dialog closes.
        const previouslyFocused = document.activeElement as HTMLElement | null;

        if (!dialog) {
            return undefined;
        }

        const buttons = dialog.querySelectorAll('button');
        const first = buttons[0];
        const last = buttons[buttons.length - 1];

        // Start on "Cancel", the safe choice.
        last.focus();

        function handleKeyDown(event: KeyboardEvent) {
            // Escape closes the dialog.
            if (event.key === 'Escape') {
                props.onCancel();
            }
            // Tab stays inside the dialog.
            if (event.key === 'Tab') {
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            if (previouslyFocused) {
                previouslyFocused.focus();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="overlay">
            <div
                ref={dialogRef}
                className="card dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="dialog-title"
            >
                <h2 id="dialog-title">{props.title}</h2>
                <p>{props.message}</p>
                <Button text="Yes, delete" onClick={props.onConfirm} />
                <Button text="Cancel" variant="secondary" onClick={props.onCancel} />
            </div>
        </div>
    );
}

export default ConfirmDialog;