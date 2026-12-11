// A small coloured label for a priority or a status.
interface BadgeProps {
  value: string;
}

function Badge(props: BadgeProps) {
  return <span className={'badge ' + props.value}>{props.value}</span>;
}

export default Badge;
