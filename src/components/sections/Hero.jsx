import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Github, Linkedin, Code2, ChefHat, ArrowRight, Download,
  Sparkles, Cpu, Brain, Globe, Layers
} from 'lucide-react';
import { personalInfo } from '../../data/portfolio';

const roles = personalInfo.roles;

const orbitIcons = [
  { Icon: Brain, label: 'AI', angle: 15, radius: 185, color: '#8c5cf5', size: 24 },
  { Icon: Cpu, label: 'Python', angle: 105, radius: 200, color: '#f4679c', size: 22 },
  { Icon: Globe, label: 'Flask', angle: 172, radius: 180, color: '#1fa393', size: 20 },
  { Icon: Sparkles, label: 'LLM', angle: 330, radius: 225, color: '#ff7d5c', size: 20 },
];

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    let animId;

    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 1.3 + 0.5,
      alpha: Math.random() * 0.25 + 0.08,
      color: ['#8c5cf5', '#ff7d5c', '#f5a623', '#1fa393'][Math.floor(Math.random() * 4)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-60"
      style={{ zIndex: 0 }}
    />
  );
}

function TypingText() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(timeout);
    }

    if (isDeleting) {
      if (displayed.length === 0) {
        setIsDeleting(false);
        setRoleIdx(i => (i + 1) % roles.length);
        return;
      }
      timeout = setTimeout(() => setDisplayed(d => d.slice(0, -1)), 45);
    } else {
      if (displayed.length === current.length) {
        setIsPaused(true);
        return;
      }
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 85);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, isPaused, roleIdx]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunset-coral via-sunset-gold to-sunset-plum">
      {displayed}
      <span className="inline-block w-[2px] h-8 bg-sunset-coral ml-1 animate-blink align-middle" />
    </span>
  );
}

function AvatarShowcase() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative flex items-center justify-center h-[480px] md:h-[620px]"
    >
      {/* Soft glow backdrop */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(140,92,245,0.22) 0%, rgba(255,125,92,0.12) 55%, transparent 75%)' }}
      />

      {/* Faceted backdrop plate, echoing a workstation backdrop in the site's own palette */}
      <div
        className="absolute w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-[40%_60%_55%_45%/50%_45%_55%_50%] opacity-70"
        style={{
          background: 'linear-gradient(135deg, rgba(255,125,92,0.10) 0%, rgba(245,166,35,0.10) 45%, rgba(140,92,245,0.14) 100%)',
          backgroundImage: `linear-gradient(135deg, rgba(255,125,92,0.08) 0%, rgba(245,166,35,0.08) 45%, rgba(140,92,245,0.12) 100%),
            repeating-linear-gradient(60deg, rgba(140,92,245,0.05) 0px, rgba(140,92,245,0.05) 1px, transparent 1px, transparent 26px),
            repeating-linear-gradient(-60deg, rgba(255,125,92,0.05) 0px, rgba(255,125,92,0.05) 1px, transparent 1px, transparent 26px)`,
          border: '1px solid rgba(140,92,245,0.12)',
        }}
      />

      {/* Dashed orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full border border-dashed border-sunset-plum/20"
      />

      {/* Orbiting tech badges */}
      {orbitIcons.map(({ Icon, label, angle, radius, color, size }, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <motion.div
            key={label}
            className="absolute hidden sm:flex flex-col items-center gap-1"
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%, -50%)' }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.5, delay: 0.5 + i * 0.1 },
              scale: { duration: 0.5, delay: 0.5 + i * 0.1 },
              y: { duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
            }}
          >
            <div
              className="w-11 h-11 rounded-2xl glass-card flex items-center justify-center"
              style={{ border: `1px solid ${color}45`, boxShadow: `0 0 16px ${color}20` }}
            >
              <Icon size={size} style={{ color }} />
            </div>
            <span className="font-mono text-[10px] font-bold" style={{ color, opacity: 0.85 }}>{label}</span>
          </motion.div>
        );
      })}

      {/* The avatar itself, sitting on a small floating desk */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Greeting speech bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 1.1 }}
          className="relative mb-2"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
            className="glass-card px-4 py-2.5 rounded-3xl rounded-bl-md shadow-lg max-w-[180px] text-center"
          >
            <p className="font-sora font-bold text-ink-800 text-xs leading-snug">
              Hey! Welcome to my little corner of the internet
              <span className="inline-block ml-1">👋</span>
            </p>
          </motion.div>
        </motion.div>

        <img
          src="/avatar-hero.webp"
          alt="Karthika Vijay avatar"
          className="relative z-10 w-[340px] md:w-[460px] h-auto drop-shadow-[0_25px_35px_rgba(59,44,26,0.22)]"
          draggable="false"
        />

        {/* Desk / platform the avatar sits on */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative -mt-4 w-80 md:w-[400px] h-8 rounded-[50%]"
          style={{
            background: 'linear-gradient(180deg, rgba(140,92,245,0.16) 0%, rgba(255,125,92,0.1) 100%)',
            border: '1px solid rgba(140,92,245,0.25)',
            boxShadow: '0 16px 32px rgba(140,92,245,0.22), inset 0 2px 4px rgba(255,255,255,0.6)',
          }}
        />
      </motion.div>


      {/* Available badge pinned near avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-6 right-2 sm:right-8 md:right-2 glass-card px-3 py-2 rounded-2xl flex items-center gap-2 shadow-lg"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-mono text-xs text-ink-700 font-bold">Open to work</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#fdf6ec] pt-28 pb-16 lg:pt-24">
      <ParticleField />

      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="orb w-[600px] h-[600px] -top-32 -left-32"
          style={{ background: 'radial-gradient(circle, rgba(255,125,92,0.35) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="orb w-[500px] h-[500px] -bottom-20 -right-20"
          style={{ background: 'radial-gradient(circle, rgba(31,163,147,0.28) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center w-full">
        {/* Left: text content */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="section-tag">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-400/50" />
              Available for Opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="font-sora font-extrabold text-5xl md:text-6xl lg:text-7xl text-ink-800 mb-4 tracking-tight leading-none flex flex-wrap justify-center lg:justify-start gap-3"
          >
            <span>Karthika</span>
            <span className="gradient-text">Vijay</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="font-sora font-semibold text-xl md:text-2xl text-ink-700 mb-6 h-10 flex items-center justify-center lg:justify-start"
          >
            <TypingText />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-dm text-ink-600 text-base md:text-lg max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed font-medium"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
          >
            <motion.a
              href="#projects"
              onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-primary flex items-center justify-center gap-2 group relative z-10"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="relative z-10">View Projects</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="/resume.pdf"
              download
              className="btn-secondary flex items-center justify-center gap-2"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Download size={16} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="flex items-center justify-center lg:justify-start gap-4"
          >
            {[
              { Icon: Github, href: personalInfo.links.github, label: 'GitHub', color: '#4a3820' },
              { Icon: Linkedin, href: personalInfo.links.linkedin, label: 'LinkedIn', color: '#2563eb' },
              { Icon: Code2, href: personalInfo.links.leetcode, label: 'LeetCode', color: '#f5a623' },
              { Icon: ChefHat, href: personalInfo.links.codechef, label: 'CodeChef', color: '#f4679c' },
            ].map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-2xl glass-card flex items-center justify-center text-ink-500 hover:text-sunset-coral transition-all duration-300"
                whileHover={{ scale: 1.12, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={19} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right: avatar showcase */}
        <div className="order-1 lg:order-2">
          <AvatarShowcase />
        </div>
      </div>
    </section>
  );
}
