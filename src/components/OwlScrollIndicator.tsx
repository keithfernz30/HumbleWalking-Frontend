import React from 'react';
import { useOwlScroll } from '../hooks/useOwlScroll';

const OwlScrollIndicator: React.FC = () => {
  useOwlScroll();

  return (
    <div className="owl-scrollbar fixed right-4 top-0 z-50" style={{ pointerEvents: 'auto' }}>
      <div 
        className="owl-emoji text-2xl transition-transform duration-100 ease-out cursor-grab active:cursor-grabbing hover:scale-110"
        style={{ 
          userSelect: 'none',
          backgroundColor: 'rgba(136, 0, 255, 0.51)',
          padding: '10px',
          borderRadius: '50%',
          display: 'inline-block'
        }}
        title="Drag to scroll"
        onClick={() => console.log('Owl clicked!')}
      >
        🦉
      </div>
    </div>
  );
};

export default OwlScrollIndicator; 