import { useState, useEffect } from 'react';

const studyAbroadPhrases = [
  "Loading wisdom...",
  "Packing for adventure...",
  "Exploring new cultures...",
  "Booking your flight...",
  "Finding your university...",
  "Learning a new language...",
  "Applying for visas...",
  "Preparing for departure..."
];

const SmartOwlLoader = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const [pupilStyle, setPupilStyle] = useState({});
  const [isFlyingAway, setIsFlyingAway] = useState(false);

  // Effect for text animation and triggering the fly-away sequence
  useEffect(() => {
    const textAnimationInterval = setInterval(() => {
      setOpacity(0);
      setTimeout(() => {
        setPhraseIndex(prevIndex => (prevIndex + 1) % studyAbroadPhrases.length);
        setOpacity(1);
      }, 500);
    }, 3000);

    let flyAwayTimerId: string | number | NodeJS.Timeout | undefined; // To hold the timeout ID for cleanup

    // Set a timer to start the final "disappear" sequence
    const finalSequenceTimer = setTimeout(() => {
      clearInterval(textAnimationInterval); // Stop changing text
      setOpacity(0); // Start fading out the final text

      // Set a second timer to make the owl fly away *after* the text has faded out
      flyAwayTimerId = setTimeout(() => {
        setIsFlyingAway(true);
      }, 1000); // This matches the text fade-out duration (1s)

    }, 9000); // Start the sequence after 9 seconds

    // Cleanup function to clear all timers when the component unmounts
    return () => {
      clearInterval(textAnimationInterval);
      clearTimeout(finalSequenceTimer);
      clearTimeout(flyAwayTimerId);
    };
  }, []);

  // Effect for handling mouse tracking for pupils
  useEffect(() => {
    const handleMouseMove = (event: { clientX: any; clientY: any; }) => {
      // Stop tracking if the owl is flying away
      if (isFlyingAway) return;

      const { clientX, clientY } = event;
      const moveX = (clientX / window.innerWidth - 0.5) * 2;
      const moveY = (clientY / window.innerHeight - 0.5) * 2;
      const pupilTranslateX = moveX * 8;
      const pupilTranslateY = moveY * 8;

      setPupilStyle({
        transform: `translate(${pupilTranslateX}px, ${pupilTranslateY}px)`
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isFlyingAway]); // Rerun effect if isFlyingAway changes

  return (
    <div className="smart-owl-container">
      <div className={`owl ${isFlyingAway ? 'fly-away' : ''}`}>
        <div className="ear left"></div>
        <div className="ear right"></div>
        <div className="eye left">
          <div className="pupil" style={pupilStyle}>
            <div className="highlight"></div>
          </div>
        </div>
        <div className="eye right">
          <div className="pupil" style={pupilStyle}>
            <div className="highlight"></div>
          </div>
        </div>

        <div className="glasses">
          <div className="lens left">
            <div className="glint"></div>
          </div>
          <div className="lens right"></div>
          <div className="bridge"></div>
        </div>

        <div className="beak"></div>
        <div className="belly"></div>
      </div>
      <div className="loader-text" style={{ opacity: opacity }}>
        {studyAbroadPhrases[phraseIndex]}
      </div>
    </div>
  );
};

export default SmartOwlLoader;

// Legacy export for backward compatibility
export function App() {
  return <SmartOwlLoader />;
}
