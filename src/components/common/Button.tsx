// A reusable button. Other files give it a text and what happens on click.
interface ButtonProps {
  text: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
  expanded?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

function Button(props: ButtonProps) {
  const variant = props.variant || 'primary';
  const type = props.type || 'button';

  return (
      <button
          type={type}
          className={'btn btn-' + variant}
          onClick={props.onClick}
          aria-expanded={props.expanded}
          aria-label={props.ariaLabel}
          disabled={props.disabled}
      >
        {props.text}
      </button>
  );
}

export default Button;