import { useState, useEffect, useCallback } from 'react';

export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isNearBottom, setIsNearBottom] = useState(false);

  const handleScroll = useCallback(() => {
    const position = window.pageYOffset;
    setScrollPosition(position);

    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrolled = window.pageYOffset;
    
    // Check if user is near bottom (within 1000px)
    const nearBottom = windowHeight + scrolled >= documentHeight - 1000;
    setIsNearBottom(nearBottom);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateScrollPosition = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', updateScrollPosition, { passive: true });
    
    return () => window.removeEventListener('scroll', updateScrollPosition);
  }, [handleScroll]);

  return { scrollPosition, isNearBottom };
} 