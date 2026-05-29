import React from 'react';
import './Navbar.css';

export interface NavbarProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Navbar: React.FC<NavbarProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-navbar " + className} style={style}>
     {children}
   </div>
 );
};
export default Navbar;
