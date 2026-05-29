import React from 'react';
import './Toast.css';

export interface ToastProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Toast: React.FC<ToastProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-toast " + className} style={style}>
     {children}
   </div>
 );
};
export default Toast;
