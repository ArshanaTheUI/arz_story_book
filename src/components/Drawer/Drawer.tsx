import React from 'react';
import './Drawer.css';

export interface DrawerProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Drawer: React.FC<DrawerProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-drawer " + className} style={style}>
     {children}
   </div>
 );
};
export default Drawer;
