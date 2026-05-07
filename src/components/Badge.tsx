interface BadgeProps {
  text: string;
  variant?: 'primary' | 'secondary' | 'success';
}

export function Badge({ text, variant = 'primary' }: BadgeProps) {
  const variantStyles = {
    primary: 'bg-purple-500/20 border border-purple-400/30 text-purple-300',
    secondary: 'bg-blue-500/20 border border-blue-400/30 text-blue-300',
    success: 'bg-green-500/20 border border-green-400/30 text-green-300',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${variantStyles[variant]}`}>
      {text}
    </span>
  );
}
