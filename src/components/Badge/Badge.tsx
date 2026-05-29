import React from 'react';
import './Badge.css';

export interface BadgeProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-badge " + className} style={style}>
     {children}
   </div>
 );
};
export default Badge;
