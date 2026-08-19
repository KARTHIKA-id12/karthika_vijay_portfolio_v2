import { motion } from 'framer-motion';

export default function SectionWrapper({ id, className = '', children }) {
  return (
    <section id={id} className={`relative py-24 md:py-32 overflow-hidden ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeader({ tag, title, subtitle, centered = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 ${centered ? 'text-center' : ''}`}
    >
      {tag && (
        <div className={`mb-4 ${centered ? 'flex justify-center' : ''}`}>
          <span className="section-tag">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            {tag}
          </span>
        </div>
      )}
      <h2 className="font-sora font-bold text-3xl md:text-5xl text-ink-800 mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-ink-500 text-lg max-w-2xl mx-auto font-dm leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function GradientOrb({ className }) {
  return (
    <div
      className={`orb animate-pulse-glow ${className}`}
      aria-hidden="true"
    />
  );
}

export function AnimatedCard({ children, className = '', delay = 0, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}
