import React from 'react';
import './Checkbox.css';

export interface CheckboxProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Checkbox: React.FC<CheckboxProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-checkbox " + className} style={style}>
     {children}
   </div>
 );
};
export default Checkbox;
