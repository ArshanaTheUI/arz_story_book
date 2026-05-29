import React from 'react';
import './Card.css';

export interface CardProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-card " + className} style={style}>
     {children}
   </div>
 );
};
export default Card;
