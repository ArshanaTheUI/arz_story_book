import React from 'react';
import './ConfirmationDialog.css';

export interface ConfirmationDialogProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-confirmationdialog " + className} style={style}>
     {children}
   </div>
 );
};
export default ConfirmationDialog;
