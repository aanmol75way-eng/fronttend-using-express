import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

const Button = ({ children, className = "", ...rest }: ButtonProps) => {
  return (
    <button className={`px-4 py-2 bg-blue-600 text-white rounded ${className}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;
