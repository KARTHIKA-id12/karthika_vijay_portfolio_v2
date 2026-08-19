import { motion } from 'framer-motion';

const wrap = 'w-full h-full';

export function AboutIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={`${wrap} ${className}`}>
      <ellipse cx="100" cy="145" rx="80" ry="10" fill="#3b2c1a" opacity="0.06" />
      <rect x="30" y="60" width="140" height="70" rx="10" fill="#fffdf8" stroke="#eccc94" strokeWidth="2" />
      <rect x="30" y="60" width="140" height="16" rx="8" fill="#f6e2c4" />
      <circle cx="40" cy="68" r="3" fill="#ff7d5c" />
      <circle cx="50" cy="68" r="3" fill="#f5a623" />
      <circle cx="60" cy="68" r="3" fill="#1fa393" />
      <rect x="45" y="90" width="70" height="6" rx="3" fill="#eccc94" />
      <rect x="45" y="102" width="100" height="6" rx="3" fill="#f6e2c4" />
      <rect x="45" y="114" width="55" height="6" rx="3" fill="#f6e2c4" />
      <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
        <circle cx="145" cy="105" r="18" fill="#ffe9b3" />
        <path d="M137 108 q8 8 16 0" stroke="#f5a623" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </motion.g>
      <motion.circle cx="20" cy="40" r="5" fill="#8c5cf5" animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2.5, repeat: Infinity }} />
      <motion.circle cx="180" cy="30" r="4" fill="#ff7d5c" animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.5 }} />
    </svg>
  );
}

export function SkillsIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={`${wrap} ${className}`}>
      <ellipse cx="100" cy="148" rx="70" ry="8" fill="#3b2c1a" opacity="0.06" />
      <motion.g style={{ transformOrigin: '100px 90px' }} animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}>
        <circle cx="100" cy="90" r="34" fill="none" stroke="#eccc94" strokeWidth="10" strokeDasharray="10 8" />
      </motion.g>
      <circle cx="100" cy="90" r="24" fill="#8c5cf5" />
      <path d="M91 90 l6 6 12 -13" stroke="#fffdf8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
        <rect x="30" y="40" width="26" height="26" rx="6" fill="#ff7d5c" />
      </motion.g>
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.8, repeat: Infinity, delay: 0.4 }}>
        <circle cx="160" cy="50" r="14" fill="#1fa393" />
      </motion.g>
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.6, repeat: Infinity, delay: 0.8 }}>
        <rect x="150" y="105" width="24" height="24" rx="12" fill="#f5a623" />
      </motion.g>
    </svg>
  );
}

export function ProjectsIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={`${wrap} ${className}`}>
      <ellipse cx="100" cy="148" rx="70" ry="8" fill="#3b2c1a" opacity="0.06" />
      <motion.g animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M100 30 Q120 60 112 100 L88 100 Q80 60 100 30 Z" fill="#ff7d5c" />
        <circle cx="100" cy="60" r="8" fill="#fffdf8" />
        <path d="M88 96 L78 118 L92 108 Z" fill="#f5a623" />
        <path d="M112 96 L122 118 L108 108 Z" fill="#f5a623" />
        <motion.path d="M94 100 Q100 125 106 100" fill="#8c5cf5" opacity="0.7"
          animate={{ scaleY: [1, 1.4, 1] }} transition={{ duration: 0.5, repeat: Infinity }} style={{ transformOrigin: '100px 100px' }} />
      </motion.g>
      <circle cx="40" cy="130" r="3" fill="#1fa393" />
      <circle cx="160" cy="40" r="3" fill="#f4679c" />
      <circle cx="160" cy="130" r="2.5" fill="#f5a623" />
    </svg>
  );
}

export function ExperienceIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={`${wrap} ${className}`}>
      <ellipse cx="100" cy="148" rx="70" ry="8" fill="#3b2c1a" opacity="0.06" />
      <rect x="55" y="70" width="90" height="60" rx="8" fill="#1fa393" />
      <rect x="55" y="70" width="90" height="16" rx="8" fill="#17806f" />
      <rect x="85" y="55" width="30" height="20" rx="4" fill="none" stroke="#1fa393" strokeWidth="6" />
      <circle cx="100" cy="100" r="6" fill="#f5a623" />
      <motion.g animate={{ rotate: [0, 8, 0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} style={{ transformOrigin: '160px 60px' }}>
        <circle cx="160" cy="55" r="16" fill="#ffe9b3" />
        <rect x="152" y="68" width="16" height="20" rx="4" fill="#8c5cf5" />
      </motion.g>
    </svg>
  );
}

export function AchievementsIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={`${wrap} ${className}`}>
      <ellipse cx="100" cy="148" rx="70" ry="8" fill="#3b2c1a" opacity="0.06" />
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M70 45 h60 l-6 30a24 24 0 0 1 -48 0Z" fill="#f5a623" stroke="#e08a10" strokeWidth="2" />
        <rect x="90" y="95" width="20" height="16" fill="#f5a623" />
        <rect x="78" y="111" width="44" height="10" rx="4" fill="#e08a10" />
        <path d="M70 48 q-22 0 -18 26 q2 12 18 12" fill="none" stroke="#e08a10" strokeWidth="4" />
        <path d="M130 48 q22 0 18 26 q-2 12 -18 12" fill="none" stroke="#e08a10" strokeWidth="4" />
        <circle cx="100" cy="58" r="7" fill="#fff3d1" />
      </motion.g>
      {[...Array(6)].map((_, i) => (
        <motion.circle
          key={i}
          cx={30 + i * 28}
          cy={20}
          r={i % 2 === 0 ? 3 : 2}
          fill={['#ff7d5c', '#f5a623', '#8c5cf5', '#1fa393', '#f4679c'][i % 5]}
          animate={{ y: [0, 110, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 3 + i * 0.3, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </svg>
  );
}

export function ContactIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" className={`${wrap} ${className}`}>
      <ellipse cx="100" cy="148" rx="70" ry="8" fill="#3b2c1a" opacity="0.06" />
      <rect x="30" y="10" width="10" height="120" fill="#eccc94" />
      <rect x="16" y="60" width="60" height="42" rx="6" fill="#ff7d5c" />
      <path d="M16 62 L46 84 L76 62" stroke="#fffdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <motion.g animate={{ rotate: [0, -12, 0] }} transition={{ duration: 2, repeat: Infinity }} style={{ transformOrigin: '30px 60px' }}>
        <rect x="24" y="45" width="24" height="16" rx="3" fill="#f5a623" />
      </motion.g>
      <motion.g animate={{ x: [0, 6, 0], y: [0, -6, 0] }} transition={{ duration: 2.6, repeat: Infinity }}>
        <circle cx="150" cy="50" r="16" fill="#1fa393" />
        <path d="M143 50 h14 M150 43 v14" stroke="#fffdf8" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      <motion.g animate={{ x: [0, -5, 0], y: [0, 6, 0] }} transition={{ duration: 3.1, repeat: Infinity, delay: 0.4 }}>
        <circle cx="165" cy="110" r="10" fill="#8c5cf5" />
      </motion.g>
    </svg>
  );
}
