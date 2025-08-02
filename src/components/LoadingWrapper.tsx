import { useState, useEffect } from 'react';
import SmartOwlLoader from '../hooks/landingpage/landingpage';

interface LoadingWrapperProps {
  children: React.ReactNode;
}

const fadeInStyles = `
  .main-site-fade-in {
    animation: fadeIn 0.5s ease-in-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

// Import the styles from the landing page component
const owlStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  @keyframes blink {
    0%, 90%, 100% {
      transform: scaleY(1); /* Eye is open */
    }
    95% {
      transform: scaleY(0.1); /* Eye is almost closed */
    }
  }

  @keyframes glint {
    0% { transform: translateX(-100px) skewX(-30deg); opacity: 0; }
    5% { opacity: 0.5; }
    10% { transform: translateX(100px) skewX(-30deg); opacity: 0; }
    100% { transform: translateX(100px) skewX(-30deg); opacity: 0; }
  }

  /* New animation for the owl flying away */
  @keyframes flyAway {
    0% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    100% {
      transform: translateY(-120vh) scale(0.2);
      opacity: 0;
    }
  }

  .smart-owl-container {
    margin: 0;
    background: radial-gradient(circle at center, #101c38 0%, #050c1b 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    overflow: hidden;
    cursor: crosshair;
  }

  .owl {
    position: relative;
    width: 200px;
    height: 240px;
    background: #2fa8ec;
    border-radius: 50% 50% 45% 45%;
    display: flex;
    justify-content: center;
    align-items: center;
    animation: float 3s ease-in-out infinite;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
  }

  /* Class to trigger the fly away animation */
  .owl.fly-away {
    animation: flyAway 2.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
  }

  /* Stop sub-animations when flying away */
  .owl.fly-away .eye,
  .owl.fly-away .glint {
    animation: none;
  }

  .belly {
    position: absolute;
    bottom: 10px;
    width: 100px;
    height: 90px;
    background: #a6e3f7;
    border-radius: 50%;
    z-index: 1;
  }

  .eye {
    position: absolute;
    top: 40px;
    width: 60px;
    height: 60px;
    background: white;
    border-radius: 50%;
    z-index: 2;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
    transform-origin: center;
    animation: blink 5s infinite ease-in-out;
  }

  .eye.left { left: 30px; }
  .eye.right { right: 30px; }

  .pupil {
    position: absolute;
    top: 18px;
    left: 18px;
    width: 24px;
    height: 24px;
    background: #442c13;
    border-radius: 50%;
    transition: transform 0.2s ease-out;
  }

  .highlight {
    position: absolute;
    top: 5px;
    left: 5px;
    width: 6px;
    height: 6px;
    background: white;
    border-radius: 50%;
  }

  .beak {
    position: absolute;
    top: 90px;
    width: 28px;
    height: 20px;
    background: #f5b648;
    border-radius: 50% 50% 40% 40%;
    z-index: 3;
    clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
  }

  .ear {
    position: absolute;
    top: -10px;
    width: 30px;
    height: 30px;
    background: #2fa8ec;
    border-radius: 50%;
    z-index: 0;
  }

  .ear.left {
    left: 20px;
    transform: rotate(-20deg);
  }

  .ear.right {
    right: 20px;
    transform: rotate(20deg);
  }

  .glasses {
    position: absolute;
    top: 36px;
    width: 100%;
    z-index: 4;
  }

  .lens {
    position: absolute;
    width: 68px;
    height: 68px;
    border: 5px solid #FFD700;
    border-radius: 50%;
    box-sizing: border-box;
    overflow: hidden;
  }

  .lens.left {
    left: 26px;
  }

  .lens.right {
    right: 26px;
  }

  .bridge {
    position: absolute;
    top: 30px;
    left: 94px;
    width: 12px;
    height: 5px;
    background: #FFD700;
  }

  .glint {
    position: absolute;
    top: 0;
    left: 0;
    width: 30px;
    height: 100%;
    background: rgba(255, 255, 255, 0.6);
    animation: glint 4s infinite ease-in-out;
  }

  .loader-text {
    margin-top: 25px;
    font-size: 1.3rem;
    color: #ffffff;
    font-weight: 600;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.4);
    transition: opacity 1s ease-in-out;
  }
`;

const LoadingWrapper = ({ children }: LoadingWrapperProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showMainSite, setShowMainSite] = useState(false);

  useEffect(() => {
    // Check if user has seen the loading screen before (optional feature)
    const hasSeenLoading = localStorage.getItem('hasSeenLoading');
    
    // For development/testing - always show loading screen
    // Remove this condition if you want to skip on subsequent visits
    if (hasSeenLoading && import.meta.env.PROD) {
      // Skip loading screen on subsequent visits (only in production)
      setIsLoading(false);
      setShowMainSite(true);
      return;
    }

    // Set a timer to transition to the main site after the owl animation completes
    // The owl animation takes about 11.5 seconds (9s + 2.5s fly away)
    const timer = setTimeout(() => {
      // Mark that user has seen the loading screen
      localStorage.setItem('hasSeenLoading', 'true');
      // Transition directly to main site without delay
      setIsLoading(false);
      setShowMainSite(true);
    }, 12000); // 12 seconds total

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{owlStyles}</style>
      <style>{fadeInStyles}</style>
      <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
        {/* Loading Screen */}
        <div 
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: isLoading ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
            pointerEvents: isLoading ? 'auto' : 'none',
            zIndex: isLoading ? 10 : 0
          }}
        >
          <SmartOwlLoader />
        </div>
        
        {/* Main Site */}
        <div 
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: showMainSite ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
            pointerEvents: showMainSite ? 'auto' : 'none',
            zIndex: showMainSite ? 10 : 0
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
};

export default LoadingWrapper; 