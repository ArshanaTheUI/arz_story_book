import React from "react";
import "./Input.css";
interface InputProps {
 label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  type?: string;
  
}

export const Input = ({
  label,
  placeholder,
  error,
  disabled = false,
  type = "text",
}: InputProps) => {
  return (
 <div className="input-wrapper">
     {label && <label className="input-label">{label}</label>}

      <input
        className={`input ${error ? "input-error" : ""}`}
        placeholder={placeholder}
        disabled={disabled}
        type={type}
      />

      {error && <p className="input-error-text">{error}</p>}</div>
  );
};