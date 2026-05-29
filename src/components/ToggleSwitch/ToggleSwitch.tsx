import React from 'react';
import './ToggleSwitch.css';

export interface ToggleSwitchProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-toggleswitch " + className} style={style}>
     {children}
   </div>
 );
};
export default ToggleSwitch;
