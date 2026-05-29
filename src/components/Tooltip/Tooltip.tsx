import React from 'react';
import './Tooltip.css';

export interface TooltipProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Tooltip: React.FC<TooltipProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-tooltip " + className} style={style}>
     {children}
   </div>
 );
};
export default Tooltip;
