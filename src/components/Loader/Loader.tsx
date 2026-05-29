import React from 'react';
import './Loader.css';

export interface LoaderProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Loader: React.FC<LoaderProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-loader " + className} style={style}>
     {children}
   </div>
 );
};
export default Loader;
