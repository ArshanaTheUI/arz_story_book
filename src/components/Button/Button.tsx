import React from "react";
import "./Button.css";
interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" |"danger";
  size?: "sm" | "md" | "lg";
    disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export const Button = ({
   children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  onClick,
}: ButtonProps) => {
  return (
   <button
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};