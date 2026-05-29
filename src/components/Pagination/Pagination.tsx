import React from 'react';
import './Pagination.css';

export interface PaginationProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Pagination: React.FC<PaginationProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-pagination " + className} style={style}>
     {children}
   </div>
 );
};
export default Pagination;
