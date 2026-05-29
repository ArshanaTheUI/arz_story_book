import React from 'react';
import './SelectDropdown.css';

export interface SelectDropdownProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const SelectDropdown: React.FC<SelectDropdownProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-selectdropdown " + className} style={style}>
     {children}
   </div>
 );
};
export default SelectDropdown;
