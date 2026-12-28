import { useToastStore } from '../../store/toastStore';

// A small message that appears in the corner of the screen.
function Toast() {
    const message = useToastStore((state) => state.message);
    const type = useToastStore((state) => state.type);
    const hideToast = useToastStore((state) => state.hideToast);

    // The outer box is always on the page, so screen readers notice new messages.
    return (
        <div role="status" aria-live="polite">
            {message !== '' && (
                <div className={'toast toast-' + type}>
                    <span>{message}</span>
                    <button onClick={hideToast} aria-label="Close message">×</button>
                </div>
            )}
        </div>
    );
}

export default Toast;