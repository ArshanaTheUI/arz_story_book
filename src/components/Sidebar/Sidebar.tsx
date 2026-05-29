import React from 'react';
import './Sidebar.css';

export interface SidebarProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Sidebar: React.FC<SidebarProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-sidebar " + className} style={style}>
     {children}
   </div>
 );
};
export default Sidebar;
