import React from 'react';
import './Carousel.css';

export interface CarouselProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Carousel: React.FC<CarouselProps> = ({ children, className = '', style }) => {
  return (
   <div className={"arz-carousel " + className} style={style}>
     {children}
   </div>
 );
};
export default Carousel;
