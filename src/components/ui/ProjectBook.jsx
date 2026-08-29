import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, X, Github, ArrowUpRight, Star } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

/**
 * A closed diary-style book labeled "Projects". Clicking it opens a two-page
 * spread; the right page turns (3D rotateY) to reveal each project's title,
 * themed art, tech stack and description — like flipping through a diary.
 */
export default function ProjectBook({ projects }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const wrapRef = useRef(null);

  const total = projects.length;
  const current = projects[Math.min(index, total - 1)];

  const goNext = () => {
    if (index >= total - 1) return;
    setDirection('next');
    setIndex(i => i + 1);
  };
  const goPrev = () => {
    if (index <= 0) return;
    setDirection('prev');
    setIndex(i => i - 1);
  };

  const handleOpen = () => {
    setIndex(0);
    setOpen(true);
  };

  const pageVariants = {
    enter: (dir) => ({ rotateY: dir === 'next' ? 78 : -78, opacity: 0.3 }),
    center: { rotateY: 0, opacity: 1 },
    exit: (dir) => ({ rotateY: dir === 'next' ? -78 : 78, opacity: 0.3 }),
  };

  return (
    <div ref={wrapRef} className="relative w-full max-w-4xl mx-auto" style={{ perspective: 2200 }}>
      <AnimatePresence mode="wait">
        {!open ? (
          /* ---------- CLOSED COVER ---------- */
          <motion.button
            key="cover"
            onClick={handleOpen}
            initial={{ opacity: 0, y: 30, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, rotateY: -35, x: -40 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6, rotateZ: -0.5 }}
            className="group relative block w-full aspect-[16/9] sm:aspect-[2/1] rounded-2xl overflow-hidden text-left cursor-pointer mx-auto"
            style={{
              background: 'linear-gradient(135deg, #ff7d5c 0%, #f5a623 45%, #8c5cf5 100%)',
              boxShadow: '0 25px 60px rgba(140,92,245,0.28), 0 2px 0 rgba(59,44,26,0.15) inset',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* spine shadow */}
            <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-10" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.28), transparent)' }} />
            {/* page-edge lines on the right, like stacked paper */}
            <div className="absolute right-0 top-2 bottom-2 w-2 sm:w-3 flex flex-col justify-between opacity-60">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-px bg-white/40" />
              ))}
            </div>

            {/* Ribbon bookmark */}
            <div className="absolute top-0 right-10 sm:right-16 w-6 sm:w-7 h-16 sm:h-20 bg-[#fdf6ec] shadow-md"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
            />

            {/* Cover texture: soft diagonal sheen */}
            <div className="absolute inset-0 opacity-20"
              style={{ background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.4) 45%, transparent 60%)' }}
            />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center gap-3 px-8 text-center">
              <motion.div
                animate={{ rotate: [0, -4, 4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center mb-1"
              >
                <BookOpen size={30} className="text-white" strokeWidth={1.6} />
              </motion.div>
              <h3 className="font-sora font-extrabold text-3xl sm:text-4xl text-white tracking-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
                Projects
              </h3>
              <p className="font-mono text-xs text-white/85 tracking-widest uppercase">
                {total} builds inside · tap to open
              </p>
            </div>
          </motion.button>
        ) : (
          /* ---------- OPEN BOOK SPREAD ---------- */
          <motion.div
            key="spread"
            initial={{ opacity: 0, rotateY: 35, x: 40 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl overflow-hidden grid sm:grid-cols-[0.85fr_1.15fr]"
            style={{ boxShadow: '0 30px 70px rgba(59,44,26,0.18)' }}
          >
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-ink-800/10 hover:bg-ink-800/20 backdrop-blur-sm flex items-center justify-center text-ink-700 transition-colors"
              aria-label="Close book"
            >
              <X size={16} />
            </button>

            {/* Left page — index / contents */}
            <div className="relative bg-[#fffaf1] p-6 sm:p-8 flex flex-col justify-between border-r border-ink-800/10"
              style={{ boxShadow: 'inset -12px 0 24px -18px rgba(59,44,26,0.25)' }}
            >
              <div>
                <span className="section-tag mb-4">Page {index + 1} of {total}</span>
                <h4 className="font-sora font-bold text-2xl text-ink-800 leading-snug mb-3">
                  {current.title}
                </h4>
                <span className="tech-badge inline-block mb-5">{current.category}</span>
                <p className="font-dm text-ink-600 text-sm leading-relaxed font-medium">
                  {current.description}
                </p>
              </div>

              <div className="hidden sm:block mt-6">
                <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-3 font-bold">Built With</p>
                <div className="flex flex-wrap gap-1.5">
                  {current.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
                </div>
              </div>
            </div>

            {/* Right page — flipping visual */}
            <div className="relative bg-[#fffdf8] min-h-[350px] sm:min-h-[500px] lg:min-h-[600px] overflow-hidden" style={{ perspective: 1800 }}>
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.45, 0, 0.2, 1] }}
                  style={{ transformOrigin: direction === 'next' ? 'left center' : 'right center', backfaceVisibility: 'hidden' }}
                  className="absolute inset-0"
                >
                  <div className={`relative w-full h-full bg-gradient-to-br ${current.gradient} flex items-center justify-center`}>
                    <div className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                      }}
                    />
                    {current.image ? (
                      <img src={current.image} alt={current.title} className="absolute inset-0 w-full h-full object-cover opacity-90" />
                    ) : (
                      <ProjectVisual id={current.id} />
                    )}
                    {current.featured && (
                      <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/25">
                        <Star size={11} className="text-white fill-white" />
                        <span className="font-mono text-[10px] text-white font-bold">Featured</span>
                      </div>
                    )}
                    <div className="absolute inset-0 project-overlay" />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Page-turn controls */}
              <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-3 z-20">
                <motion.button
                  onClick={goPrev}
                  disabled={index === 0}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm shadow-lg flex items-center justify-center text-ink-700 disabled:opacity-30 transition-opacity"
                  aria-label="Previous project"
                >
                  <ChevronLeft size={18} />
                </motion.button>
                <div className="flex items-center gap-1.5 bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {projects.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setDirection(i > index ? 'next' : 'prev'); setIndex(i); }}
                      className={`carousel-dot ${i === index ? 'active' : ''}`}
                      aria-label={`Go to page ${i + 1}`}
                    />
                  ))}
                </div>
                <motion.button
                  onClick={goNext}
                  disabled={index === total - 1}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm shadow-lg flex items-center justify-center text-ink-700 disabled:opacity-30 transition-opacity"
                  aria-label="Next project"
                >
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
