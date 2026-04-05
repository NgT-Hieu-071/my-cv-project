import React, { useEffect, useRef, useState } from 'react';
import './ScrollZoom.css';

const ScrollZoom = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    // Sử dụng Intersection Observer để theo dõi vị trí cuộn chuột
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // Khi phần tử xuất hiện 20% trên màn hình -> bật hiệu ứng
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          // Khi cuộn qua khuất màn hình -> thu nhỏ lại
          setIsVisible(false);
        }
      });
    }, { threshold: 0.2 });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`scroll-zoom-element ${isVisible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
};

export default ScrollZoom;