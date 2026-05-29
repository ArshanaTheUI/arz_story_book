import React from 'react';
import './ProgressBar.css';

export interface ProgressBarProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-progressbar " + className} style={style}>
     {children}
   </div>
 );
};
export default ProgressBar;
