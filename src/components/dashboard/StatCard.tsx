// One number on the dashboard, for example "Total Tasks: 12".
interface StatCardProps {
    label: string;
    value: number | string;
}

function StatCard(props: StatCardProps) {
    return (
        <div className="card stat">
            <p>{props.label}</p>
            <strong>{props.value}</strong>
        </div>
    );
}

export default StatCard;