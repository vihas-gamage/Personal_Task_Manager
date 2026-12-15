import Button from './Button';

// A pop-up that asks "are you sure?".
interface ConfirmDialogProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmDialog(props: ConfirmDialogProps) {
    return (
        <div className="overlay">
            <div className="card dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
                <h2 id="dialog-title">{props.title}</h2>
                <p>{props.message}</p>
                <Button text="Yes, delete" onClick={props.onConfirm} />
                <Button text="Cancel" variant="secondary" onClick={props.onCancel} />
            </div>
        </div>
    );
}

export default ConfirmDialog;