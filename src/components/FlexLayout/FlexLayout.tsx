import React from 'react';
import './FlexLayout.css';

export interface FlexLayoutProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const FlexLayout: React.FC<FlexLayoutProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-flexlayout " + className} style={style}>
     {children}
   </div>
 );
};
export default FlexLayout;
