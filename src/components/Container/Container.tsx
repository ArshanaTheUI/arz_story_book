import React from 'react';
import './Container.css';

export interface ContainerProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Container: React.FC<ContainerProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-container " + className} style={style}>
     {children}
   </div>
 );
};
export default Container;
