import React from 'react';
import './Tabs.css';

export interface TabsProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Tabs: React.FC<TabsProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-tabs " + className} style={style}>
     {children}
   </div>
 );
};
export default Tabs;
