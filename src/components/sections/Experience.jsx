import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Zap } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import SectionWrapper, { SectionHeader, GradientOrb } from '../ui/SectionWrapper';
import { ExperienceIllustration } from '../ui/Illustrations';
import { experience } from '../../data/portfolio';

function ExperienceCard({ exp, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-8 w-10 h-10 rounded-full bg-gradient-to-br from-sunset-coral to-sunset-gold flex items-center justify-center shadow-lg shadow-sunset-coral/30 z-10">
        <Briefcase size={16} className="text-white" />
      </div>

      {/* Timeline line */}
      <div className="absolute left-5 top-[4.5rem] bottom-0 w-px bg-gradient-to-b from-sunset-coral/50 to-transparent" />

      {/* Content card */}
      <div className="ml-16">
        <motion.div whileHover={{ y: -4 }}>
          <Tilt
            tiltMaxAngleX={4}
            tiltMaxAngleY={4}
            scale={1.01}
            transitionSpeed={2500}
            glareEnable={true}
            glareMaxOpacity={0.05}
            className="glass-card p-7 rounded-3xl relative overflow-hidden group border border-ink-800/5 hover:border-sunset-coral/35 transition-all duration-500"
          >
            {/* Gradient top */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${exp.color} opacity-70 group-hover:opacity-100 transition-opacity duration-500`} />

          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 group-hover:opacity-15 transition-opacity"
            style={{ background: 'radial-gradient(circle at top right, #ff7d5c, transparent)' }}
          />

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="section-tag text-xs py-1 px-3">{exp.type}</span>
              </div>
              <h3 className="font-sora font-bold text-2xl text-ink-800 mb-1">{exp.title}</h3>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${exp.color}`} />
                <span className="font-sora font-semibold text-sunset-coral text-lg">{exp.company}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:text-right">
              <div className="flex items-center gap-1.5 text-ink-600 text-sm sm:justify-end font-semibold">
                <Calendar size={14} />
                <span className="font-mono">{exp.period}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-emerald-600 text-xs font-mono font-bold sm:justify-end">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Completed
              </div>
            </div>
          </div>

          {/* Responsibilities */}
          <div className="space-y-3">
            <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-4 font-bold">Key Responsibilities</p>
            {exp.responsibilities.map((resp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                className="flex items-start gap-3 group/item"
              >
                <div className="w-5 h-5 rounded-full bg-sunset-coral/15 border border-sunset-coral/30 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-sunset-coral/30 transition-colors">
                  <CheckCircle2 size={12} className="text-sunset-coral" />
                </div>
                <span className="font-dm text-ink-600 text-sm leading-relaxed font-medium">{resp}</span>
              </motion.div>
            ))}
          </div>

          {/* Skills used */}
          <div className="mt-6 pt-6 border-t border-ink-800/5">
            <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-3 font-bold">Technologies Used</p>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Machine Learning', 'Flask', 'Scikit-learn', 'Feature Engineering', 'REST APIs'].map(t => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>
          </div>
          </Tilt>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-gradient-to-b from-transparent via-[#fbeed9]/60 to-transparent">
      <GradientOrb className="w-80 h-80 top-0 left-0 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(255,125,92,0.4) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <SectionHeader
              tag="Work Experience"
              title={<>Professional <span className="gradient-text">Journey</span></>}
              subtitle="Real-world experience building AI solutions and backend systems."
              centered={false}
            />
          </div>
          <div className="hidden lg:block w-40 opacity-90"><ExperienceIllustration /></div>
        </div>

        {/* Note for future */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 glass-card p-4 rounded-2xl border border-sunset-teal/25 flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-sunset-teal/15 flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-sunset-teal" />
          </div>
          <p className="font-dm text-ink-600 text-sm font-medium">
            <span className="text-sunset-teal font-bold">Fresher with hands-on experience</span> — building intelligent systems and contributing to real-world AI solutions since 2024.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experience.map((exp, i) => (
            <ExperienceCard key={exp.title} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
