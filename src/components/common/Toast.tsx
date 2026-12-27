import { useToastStore } from '../../store/toastStore';

// A small message that appears in the corner of the screen.
function Toast() {
    const message = useToastStore((state) => state.message);
    const type = useToastStore((state) => state.type);
    const hideToast = useToastStore((state) => state.hideToast);

    if (message === '') {
        return null; // nothing to show
    }

    return (
        <div className={'toast toast-' + type} role={type === 'error' ? 'alert' : 'status'}>
            <span>{message}</span>
            <button onClick={hideToast} aria-label="Close message">×</button>
        </div>
    );
}

export default Toast;