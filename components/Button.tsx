import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "py-3 px-6 rounded-xl font-bold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-rocket-red text-white hover:bg-red-600 shadow-lg shadow-red-900/20",
    secondary: "bg-rocket-yellow text-rocket-dark hover:bg-yellow-400 shadow-lg",
    danger: "bg-red-800 text-white hover:bg-red-900",
    outline: "border-2 border-rocket-light/30 text-rocket-light hover:bg-rocket-light/10"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};