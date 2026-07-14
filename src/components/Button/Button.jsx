import './Button.css';

/**
 * LL.V2/Mol/BTNs
 * variant: 'primary' | 'secondary'
 */
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`ll-btn ll-btn--${variant}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
