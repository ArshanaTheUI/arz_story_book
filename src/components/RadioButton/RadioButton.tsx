import React from 'react';
import './RadioButton.css';

export interface RadioButtonProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const RadioButton: React.FC<RadioButtonProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-radiobutton " + className} style={style}>
     {children}
   </div>
 );
};
export default RadioButton;
