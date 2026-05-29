import React from 'react';
import './Textarea.css';

export interface TextareaProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Textarea: React.FC<TextareaProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-textarea " + className} style={style}>
     {children}
   </div>
 );
};
export default Textarea;
