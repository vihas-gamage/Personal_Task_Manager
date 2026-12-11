// Shown when there is nothing to display.
interface EmptyStateProps {
  title: string;
  message: string;
}

function EmptyState(props: EmptyStateProps) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>{props.message}</p>
    </div>
  );
}

export default EmptyState;
