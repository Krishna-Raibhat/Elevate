interface Props {
  label: string;
  onClick?: () => void;
  className?: string;
}

const Button = ({ label, onClick, className }: Props) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
