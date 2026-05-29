import React from 'react';
import './Breadcrumb.css';

export interface BreadcrumbProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-breadcrumb " + className} style={style}>
     {children}
   </div>
 );
};
export default Breadcrumb;
