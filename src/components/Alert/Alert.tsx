// import React from "react";
// import "./Alert.css";

// export interface AlertProps {
//   children?: React.ReactNode;
//   className?: string;
// }

// const Alert = ({ children, className = "" }: AlertProps) => {
//   return (
//     <div className={`arz-alert ${className}`}>
//       {children}
//     </div>
//   );
// };

// export default Alert;

import React from "react";
import "./Alert.css";

export interface AlertProps {
  children?: React.ReactNode;
}

const Alert = ({ children }: AlertProps) => {
  return <div className="arz-alert">{children}</div>;
};

export default Alert;