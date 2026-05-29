import React from 'react';
import './Avatar.css';

export interface AvatarProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Avatar: React.FC<AvatarProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-avatar " + className} style={style}>
     {children}
   </div>
 );
};
export default Avatar;
