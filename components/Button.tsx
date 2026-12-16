type ButtonProps = {
  scheme?: "white" | "black";
  text: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  selected?: boolean;
  disabled?: boolean;
  role?: React.AriaRole;
};

export default function Button({
  text,
  scheme = 'white',
  disabled = false,
  selected = false,
  onClick,
  role,
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`commonButton ${scheme}${selected ? " selected" : ""}`}
      role={role}
      aria-selected={role === "tab" ? selected : undefined}
      onClick={onClick}
    >
      {text}
    </button>
  )
}