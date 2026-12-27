import type { ReactNode } from 'react';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

// Shows "loading" or an error, otherwise shows the page inside it.
interface PageStateProps {
    loading: boolean;
    error: string;
    onRetry: () => void;
    children: ReactNode;
}

function PageState(props: PageStateProps) {
    if (props.loading) {
        return <LoadingSpinner />;
    }
    if (props.error) {
        return (
            <div>
                <p className="error" role="alert">{props.error}</p>
                <Button text="Try again" onClick={props.onRetry} />
            </div>
        );
    }
    return <>{props.children}</>;
}

export default PageState;