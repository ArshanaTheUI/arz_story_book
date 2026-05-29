import React from 'react';
import './Skeleton.css';

export interface SkeletonProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Skeleton: React.FC<SkeletonProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-skeleton " + className} style={style}>
     {children}
   </div>
 );
};
export default Skeleton;
