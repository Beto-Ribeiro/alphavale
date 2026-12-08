import { useEffect, useRef, useState } from 'react';

export function useScrollState() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 56);

      const delta = currentY - lastYRef.current;
      if (currentY < 80) {
        setIsScrollingDown(false);
      } else if (delta > 12) {
        setIsScrollingDown(true);
      } else if (delta < -10) {
        setIsScrollingDown(false);
      }

      lastYRef.current = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { isScrolled, isScrollingDown };
}
