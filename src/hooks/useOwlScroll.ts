import { useEffect, useRef } from 'react';

export const useOwlScroll = () => {
  const isDragging = useRef(false);
  const startY = useRef(0);
  const startScrollY = useRef(0);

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

      // Mouse down event - start dragging
      const handleMouseDown = (e: MouseEvent) => {
        console.log('Mouse down on owl');
        isDragging.current = true;
        startY.current = e.clientY;
        startScrollY.current = window.scrollY;
        owl.style.cursor = 'grabbing';
        e.preventDefault();
      };

      // Mouse move event - handle dragging
      const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging.current) return;

        console.log('Dragging owl', e.clientY);
        const scrollHeight = document.body.scrollHeight - window.innerHeight;
        const viewportHeight = window.innerHeight;
        
        // Calculate scroll percentage based on mouse position relative to viewport
        const mouseY = e.clientY;
        const scrollPercent = Math.max(0, Math.min(1, mouseY / viewportHeight));
        const newScrollY = scrollPercent * scrollHeight;
        
        console.log('Scrolling to:', newScrollY);
        window.scrollTo(0, newScrollY);
      };

      // Mouse up event - stop dragging
      const handleMouseUp = () => {
        isDragging.current = false;
        owl.style.cursor = 'grab';
      };

      // Touch events for mobile
      const handleTouchStart = (e: TouchEvent) => {
        isDragging.current = true;
        startY.current = e.touches[0].clientY;
        startScrollY.current = window.scrollY;
        owl.style.cursor = 'grabbing';
        e.preventDefault();
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (!isDragging.current) return;

        const touchY = e.touches[0].clientY;
        const scrollHeight = document.body.scrollHeight - window.innerHeight;
        const viewportHeight = window.innerHeight;
        
        // Calculate scroll percentage based on touch position relative to viewport
        const scrollPercent = Math.max(0, Math.min(1, touchY / viewportHeight));
        const newScrollY = scrollPercent * scrollHeight;
        
        window.scrollTo(0, newScrollY);
      };

      const handleTouchEnd = () => {
        isDragging.current = false;
        owl.style.cursor = 'grab';
      };

      updateOwlPosition();
      window.addEventListener("scroll", updateOwlPosition);
      window.addEventListener("resize", updateOwlPosition);

      // Add drag event listeners
      owl.addEventListener("mousedown", handleMouseDown);
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      owl.addEventListener("touchstart", handleTouchStart);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleTouchEnd);

      return () => {
        window.removeEventListener("scroll", updateOwlPosition);
        window.removeEventListener("resize", updateOwlPosition);
        owl.removeEventListener("mousedown", handleMouseDown);
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        owl.removeEventListener("touchstart", handleTouchStart);
        document.removeEventListener("touchmove", handleTouchMove);
        document.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, []);
}; 