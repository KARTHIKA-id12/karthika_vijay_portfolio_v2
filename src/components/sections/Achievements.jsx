import { motion } from 'framer-motion';
import { GraduationCap, Code2, Medal, Zap, TrendingUp, Flame, Trophy, Award } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import SectionWrapper, { SectionHeader, GradientOrb } from '../ui/SectionWrapper';
import Carousel from '../ui/Carousel';
import { AchievementsIllustration } from '../ui/Illustrations';
import { achievements, certifications } from '../../data/portfolio';

const iconMap = { GraduationCap, Code2, Medal, Zap, TrendingUp, Flame, Trophy, Award };

function AchievementCard({ icon: iconName, title, desc, color, index }) {
  const Icon = iconMap[iconName] || Trophy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <motion.div whileHover={{ y: -8, scale: 1.03 }} className="h-full">
        <Tilt
          tiltMaxAngleX={10}
          tiltMaxAngleY={10}
          scale={1.02}
          transitionSpeed={2000}
          glareEnable={true}
          glareMaxOpacity={0.08}
          className="group relative glass-card p-6 rounded-3xl text-center overflow-hidden border border-ink-800/5 hover:border-sunset-gold/40 transition-all duration-500 cursor-default h-full"
        >
          {/* Background glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 30%, ${color.includes('amber') ? 'rgba(245,166,35,0.1)' : color.includes('orange') ? 'rgba(249,115,22,0.1)' : color.includes('cyan') ? 'rgba(31,163,147,0.1)' : color.includes('violet') ? 'rgba(140,92,245,0.1)' : color.includes('emerald') ? 'rgba(16,185,129,0.1)' : 'rgba(244,103,156,0.1)'} 0%, transparent 60%)` }}
      />

      {/* Floating trophy effect */}
      <motion.div
        className="relative mx-auto mb-4 w-16 h-16"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3 + index * 0.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
      >
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-xl`}
          style={{ boxShadow: `0 10px 30px ${color.includes('amber') ? 'rgba(245,166,35,0.35)' : color.includes('violet') ? 'rgba(140,92,245,0.35)' : 'rgba(31,163,147,0.35)'}` }}
        >
          <Icon size={28} className="text-white" />
        </div>
      </motion.div>

      <h3 className="font-sora font-bold text-ink-800 text-lg mb-1 group-hover:text-sunset-coral transition-colors">{title}</h3>
      <p className="font-dm text-ink-600 text-sm font-medium">{desc}</p>

      {/* Sparkle effect */}
      <motion.div
        className="absolute top-3 right-3 text-sunset-gold"
        animate={{ rotate: [0, 20, -20, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
      >
        ✦
      </motion.div>
        </Tilt>
      </motion.div>
    </motion.div>
  );
}

function CertCard({ cert, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-card p-5 rounded-2xl group cursor-default border border-ink-800/5 hover:border-ink-800/15 transition-all duration-300 h-full"
    >
      <div className={`h-1 w-10 bg-gradient-to-r ${cert.color} rounded mb-3 group-hover:w-full transition-all duration-500`} />
      <h4 className="font-sora font-bold text-ink-800 text-sm mb-1">{cert.title}</h4>
      <p className="font-mono text-xs text-ink-500">{cert.org}</p>
      <div className="mt-3 flex items-center gap-1.5">
        <Award size={12} className="text-sunset-coral" />
        <span className="font-mono text-xs text-sunset-coral font-bold">Certified</span>
      </div>
    </motion.div>
  );
}

function CertificationSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-20"
    >
      <div className="text-center mb-10">
        <span className="section-tag">
          <span className="w-1.5 h-1.5 rounded-full bg-sunset-coral animate-pulse" />
          Certifications
        </span>
        <h3 className="font-sora font-bold text-2xl md:text-3xl text-ink-800 mt-4">
          Industry <span className="gradient-text-alt">Certifications</span>
        </h3>
      </div>
      <Carousel slideClassName="w-[75%] sm:w-1/3 lg:w-1/4">
        {certifications.map((cert, i) => (
          <CertCard key={cert.title} cert={cert} index={i} />
        ))}
      </Carousel>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <GradientOrb className="w-96 h-96 -bottom-32 right-0 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.4) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <SectionHeader
              tag="Achievements"
              title={<>Milestones &amp; <span className="gradient-text">Honours</span></>}
              subtitle="Recognition of consistent dedication, problem-solving, and academic excellence."
              centered={false}
            />
          </div>
          <div className="hidden lg:block w-32 opacity-90"><AchievementsIllustration /></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map((ach, i) => (
            <AchievementCard key={ach.title} {...ach} index={i} />
          ))}
        </div>

        <CertificationSection />
      </div>
    </SectionWrapper>
  );
}
