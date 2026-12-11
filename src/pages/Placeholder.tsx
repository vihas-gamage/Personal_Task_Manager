import EmptyState from '../components/common/EmptyState';

// A temporary page. We replace it with real pages later.
interface PlaceholderProps {
  title: string;
}

function Placeholder(props: PlaceholderProps) {
  return (
    <div>
      <h1>{props.title}</h1>
      <EmptyState title="Not built yet" message="This page is planned for a later week." />
    </div>
  );
}

export default Placeholder;
