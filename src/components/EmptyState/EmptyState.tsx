import React from 'react';
import './EmptyState.css';

export interface EmptyStateProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-emptystate " + className} style={style}>
     {children}
   </div>
 );
};
export default EmptyState;
