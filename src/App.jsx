import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import CustomCursor from './components/ui/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Achievements from './components/sections/Achievements';
import CodingProfiles from './components/sections/CodingProfiles';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';

function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 500);
          return 100;
        }
        return p + 2;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] bg-[#fdf6ec] flex flex-col items-center justify-center"
    >
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="orb w-80 h-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(circle, rgba(255,125,92,0.25) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 text-center">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex justify-center"
        >
          <img src="/avatar-hero.png" alt="" className="w-24 h-auto" draggable="false" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-sora font-bold text-2xl text-ink-800 mb-2"
        >
          Karthika V
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-mono text-sm text-sunset-coral mb-8"
        >
          AI Engineer &amp; Full Stack Developer
        </motion.p>

        {/* Progress bar */}
        <div className="w-56 mx-auto">
          <div className="h-1.5 bg-ink-800/10 rounded-full overflow-hidden mb-3">
            <motion.div
              className="h-full bg-gradient-to-r from-sunset-coral via-sunset-gold to-sunset-plum rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <p className="font-mono text-xs text-ink-500">{progress}%</p>
        </div>
      </div>
    </motion.div>
  );
}

function MouseGlow() {
  useEffect(() => {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,125,92,0.05) 0%, transparent 70%);
      pointer-events: none;
      z-index: 1;
      transform: translate(-50%, -50%);
      transition: left 0.3s ease, top 0.3s ease;
    `;
    document.body.appendChild(glow);

    const handleMove = (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.body.removeChild(glow);
    };
  }, []);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      <MouseGlow />

      <AnimatePresence>
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <CodingProfiles />
            <Contact />
          </main>

          <Footer />
        </motion.div>
      )}
    </>
  );
}
