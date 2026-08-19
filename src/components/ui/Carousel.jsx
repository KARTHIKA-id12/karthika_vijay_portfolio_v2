import { useRef, useState, useEffect, Children } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * A horizontally-scrolling, swipeable slider with arrow controls and dots.
 * Children are rendered as individual slides (one per visible "page" on mobile,
 * multiple visible on desktop depending on slideClassName width).
 */
export default function Carousel({ children, slideClassName = 'w-full sm:w-1/2 lg:w-1/3', gap = 'gap-5' }) {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const items = Children.toArray(children);

  const scrollToIndex = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[idx];
    if (slide) {
      track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
  };

  const handlePrev = () => scrollToIndex(Math.max(0, activeIdx - 1));
  const handleNext = () => scrollToIndex(Math.min(items.length - 1, activeIdx + 1));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const children = Array.from(track.children);
      let closest = 0;
      let minDist = Infinity;
      children.forEach((child, i) => {
        const dist = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActiveIdx(closest);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className={`carousel-track flex ${gap} overflow-x-auto pb-4 -mx-1 px-1 scrollbar-none`}
        style={{ scrollbarWidth: 'none' }}
      >
        {items.map((child, i) => (
          <div
            key={i}
            className={`carousel-slide flex-shrink-0 ${slideClassName} transition-all duration-500 ease-out ${
              i === activeIdx ? 'scale-100 md:scale-105 opacity-100 z-10' : 'scale-95 opacity-60'
            }`}
            style={{ transformOrigin: 'center' }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <motion.button
          onClick={handlePrev}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-ink-600 hover:text-sunset-coral transition-colors disabled:opacity-30"
          disabled={activeIdx === 0}
          aria-label="Previous"
        >
          <ChevronLeft size={18} />
        </motion.button>

        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`carousel-dot ${activeIdx === i ? 'active' : ''}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <motion.button
          onClick={handleNext}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-ink-600 hover:text-sunset-coral transition-colors disabled:opacity-30"
          disabled={activeIdx === items.length - 1}
          aria-label="Next"
        >
          <ChevronRight size={18} />
        </motion.button>
      </div>
    </div>
  );
}
