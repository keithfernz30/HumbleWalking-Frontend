import { useEffect } from 'react';

export const useOwlScroll = () => {
  useEffect(() => {
    // Owl Scroll Tracker
    const owl = document.querySelector(".owl-emoji") as HTMLElement;
    if (owl) {
      const updateOwlPosition = () => {
        const scrollTop = window.scrollY;
        const scrollHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
        
        // Move owl along the right side, from top to bottom of viewport
        const viewportHeight = window.innerHeight;
        const owlHeight = 40; // Approximate height of owl emoji
        const maxPosition = viewportHeight - owlHeight - 20; // 20px padding from bottom
        const owlPosition = scrollPercent * maxPosition;
        
        owl.style.transform = `translateY(${owlPosition}px)`;
      };

      updateOwlPosition();
      window.addEventListener("scroll", updateOwlPosition);
      window.addEventListener("resize", updateOwlPosition);

      return () => {
        window.removeEventListener("scroll", updateOwlPosition);
        window.removeEventListener("resize", updateOwlPosition);
      };
    }
  }, []);
}; 