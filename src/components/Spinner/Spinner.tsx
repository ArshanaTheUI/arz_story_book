import React from 'react';
import './Spinner.css';

export interface SpinnerProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Spinner: React.FC<SpinnerProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-spinner " + className} style={style}>
     {children}
   </div>
 );
};
export default Spinner;
