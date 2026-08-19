import { motion } from 'framer-motion';
import { Code2, Trophy, Flame, Briefcase, Star, GraduationCap } from 'lucide-react';
import SectionWrapper, { SectionHeader, GradientOrb } from '../ui/SectionWrapper';
import { AboutIllustration } from '../ui/Illustrations';
import { stats, about } from '../../data/portfolio';

const iconMap = { Code: Code2, Trophy, Flame, Briefcase, Star };

function StatCard({ value, label, icon: iconName, index }) {
  const Icon = iconMap[iconName] || Code2;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="stat-card group cursor-default"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,125,92,0.1) 0%, transparent 70%)' }}
      />

      {/* Icon */}
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sunset-coral/20 to-sunset-plum/20 border border-sunset-coral/25 flex items-center justify-center mx-auto mb-4 group-hover:border-sunset-coral/50 transition-colors duration-300">
        <Icon size={22} className="text-sunset-coral group-hover:scale-110 transition-transform" />
      </div>

      {/* Counter */}
      <motion.div
        className="font-sora font-extrabold text-3xl md:text-4xl gradient-text mb-1"
      >
        {value}
      </motion.div>
      <p className="font-dm text-ink-600 text-sm font-semibold">{label}</p>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-sunset-coral/50 to-transparent group-hover:w-3/4 transition-all duration-500" />
    </motion.div>
  );
}

export default function About() {
  return (
    <SectionWrapper id="about">
      {/* Background elements */}
      <GradientOrb className="w-80 h-80 top-0 right-0 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(255,125,92,0.5) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="About Me"
          title={<>Who I <span className="gradient-text">Am</span></>}
          subtitle="Passionate AI/ML engineer building the future, one intelligent system at a time."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left: Visual card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Profile visual */}
            <div className="relative w-full max-w-md mx-auto">
              {/* Rotating border ring */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-2 rounded-3xl"
                  style={{
                    background: 'conic-gradient(from 0deg, #ff7d5c, #f5a623, #8c5cf5, #ff7d5c)',
                    filter: 'blur(2px)',
                    opacity: 0.35,
                  }}
                />
              </div>

              {/* Main card */}
              <div className="relative glass-card p-8 rounded-3xl overflow-hidden">
                {/* Avatar */}
                <div className="w-48 h-48 rounded-full mx-auto mb-6 overflow-hidden border-4 border-sunset-coral/30 bg-gradient-to-br from-sunset-coral via-sunset-gold to-sunset-plum relative flex items-center justify-center shadow-xl">
                  <img
                    src="/profile.png"
                    alt="Karthika Vijay"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    onError={(e) => { e.target.style.opacity = 0; }}
                  />
                </div>

                <h3 className="font-sora font-bold text-xl text-ink-800 text-center mb-1">Karthika Vijay</h3>
                <p className="font-mono text-sunset-coral text-sm text-center mb-6">AI &amp; Data Science Undergraduate</p>

                {/* Status */}
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-400/50" />
                  <span className="font-mono text-xs text-emerald-600 font-bold">Open to Opportunities</span>
                </div>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Python', 'ML/AI', 'Flask', 'React'].map(t => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-6"
          >
            <div className="w-40 mb-2 opacity-90">
              <AboutIllustration />
            </div>

            {about.split('\n\n').map((para, i) => (
              <p key={i} className="font-dm text-ink-600 text-base md:text-lg leading-relaxed font-medium">
                {para}
              </p>
            ))}

            {/* Interest chips */}
            <div className="pt-4">
              <p className="font-mono text-xs text-sunset-coral tracking-widest uppercase mb-4 font-bold">Core Interests</p>
              <div className="flex flex-wrap gap-2">
                {['AI / ML', 'Deep Learning', 'Computer Vision', 'NLP', 'Full Stack', 'Backend Engineering'].map(tag => (
                  <motion.span
                    key={tag}
                    whileHover={{ scale: 1.08 }}
                    className="skill-pill"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
