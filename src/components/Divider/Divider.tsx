import React from 'react';
import './Divider.css';

export interface DividerProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Divider: React.FC<DividerProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-divider " + className} style={style}>
     {children}
   </div>
 );
};
export default Divider;
