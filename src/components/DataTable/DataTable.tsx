import React from 'react';
import './DataTable.css';

export interface DataTableProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const DataTable: React.FC<DataTableProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-datatable " + className} style={style}>
     {children}
   </div>
 );
};
export default DataTable;
