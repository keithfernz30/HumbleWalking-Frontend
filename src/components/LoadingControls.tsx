import { resetLoadingScreen, skipLoadingScreen } from '../utils/loadingUtils';

const LoadingControls = () => {
  // Only show in development mode
  if (import.meta.env.PROD) {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 9999,
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px'
    }}>
      <div style={{ marginBottom: '5px' }}>Loading Controls (Dev Only)</div>
      <button 
        onClick={resetLoadingScreen}
        style={{
          marginRight: '5px',
          padding: '2px 8px',
          fontSize: '10px',
          background: '#ff4444',
          color: 'white',
          border: 'none',
          borderRadius: '3px',
          cursor: 'pointer'
        }}
      >
        Reset
      </button>
      <button 
        onClick={skipLoadingScreen}
        style={{
          padding: '2px 8px',
          fontSize: '10px',
          background: '#44ff44',
          color: 'white',
          border: 'none',
          borderRadius: '3px',
          cursor: 'pointer'
        }}
      >
        Skip
      </button>
    </div>
  );
};

export default LoadingControls; 