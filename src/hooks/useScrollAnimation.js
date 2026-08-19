import { useEffect, useRef } from 'react';

export function useScrollAnimation(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('animate-in');
          if (options.once !== false) observer.disconnect();
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px 0px -60px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.once]);

  return ref;
}

export function useStaggerChildren(delay = 100) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = container.querySelectorAll('[data-stagger]');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((child, i) => {
            setTimeout(() => {
              child.classList.add('animate-in');
            }, i * delay);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [delay]);

  return ref;
}

export function useCounter(target, duration = 2000, startOnView = true) {
  const ref = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const animate = () => {
      const num = parseInt(target.replace(/\D/g, ''));
      const suffix = target.replace(/[\d]/g, '');
      let start = 0;
      const step = num / (duration / 16);

      const update = () => {
        start += step;
        if (start < num) {
          el.textContent = Math.floor(start) + suffix;
          counterRef.current = requestAnimationFrame(update);
        } else {
          el.textContent = target;
        }
      };
      counterRef.current = requestAnimationFrame(update);
    };

    if (!startOnView) {
      animate();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (counterRef.current) cancelAnimationFrame(counterRef.current);
    };
  }, [target, duration, startOnView]);

  return ref;
}
