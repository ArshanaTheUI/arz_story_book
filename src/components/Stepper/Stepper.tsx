import React from 'react';
import './Stepper.css';

export interface StepperProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Stepper: React.FC<StepperProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-stepper " + className} style={style}>
     {children}
   </div>
 );
};
export default Stepper;
