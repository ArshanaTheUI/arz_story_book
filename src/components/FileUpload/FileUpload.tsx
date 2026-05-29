import React from 'react';
import './FileUpload.css';

export interface FileUploadProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const FileUpload: React.FC<FileUploadProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-fileupload " + className} style={style}>
     {children}
   </div>
 );
};
export default FileUpload;
