// A reusable button. Other files give it a text and what happens on click.
interface ButtonProps {
  text: string;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  disabled?: boolean;
}
function Button(props: ButtonProps) {
  const variant = props.variant || 'primary';
  const type = props.type || 'button';

  return (
    <button
      type={type}
      className={'btn btn-' + variant}
      onClick={props.onClick}
      aria-expanded={props.disabled}
    >
      {props.text}
    </button>
  );
}

export default Button;
