import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.97] disabled:opacity-55 disabled:cursor-not-allowed';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-[#6B1F10] text-white hover:bg-[#56180B] shadow-sm',
    secondary: 'bg-[#EDE8DE] text-[#1E1512] hover:bg-[#E2DBD0]',
    outline: 'bg-white border border-[#E7DDD3] text-[#1E1512] hover:border-[#6B1F10] hover:text-[#6B1F10]',
    ghost: 'bg-transparent text-[#1E1512] hover:bg-[#EDE8DE]/60',
    white: 'bg-white text-[#1E1512] hover:bg-[#FBF7F2] shadow-sm',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm sm:text-base',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </button>
  );
}
