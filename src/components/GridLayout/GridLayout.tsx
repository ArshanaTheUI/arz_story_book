import React from 'react';
import './GridLayout.css';

export interface GridLayoutProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const GridLayout: React.FC<GridLayoutProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-gridlayout " + className} style={style}>
     {children}
   </div>
 );
};
export default GridLayout;
