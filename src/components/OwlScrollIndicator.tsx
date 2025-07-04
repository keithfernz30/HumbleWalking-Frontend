import React from 'react';
import { useOwlScroll } from '../hooks/useOwlScroll';

const OwlScrollIndicator: React.FC = () => {
  useOwlScroll();

  return (
    <div className="owl-scrollbar fixed right-4 top-0 z-50 pointer-events-none">
      <div className="owl-emoji text-2xl transition-transform duration-100 ease-out">🦉</div>
    </div>
  );
};

export default OwlScrollIndicator; 