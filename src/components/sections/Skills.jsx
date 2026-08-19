import { motion } from 'framer-motion';
import { Terminal, Server, Brain, Wrench, Cloud } from 'lucide-react';
import SectionWrapper, { SectionHeader, GradientOrb } from '../ui/SectionWrapper';
import Carousel from '../ui/Carousel';
import { SkillsIllustration } from '../ui/Illustrations';
import { skills } from '../../data/portfolio';

const iconMap = { Terminal, Server, Brain, Wrench, Cloud };

function SkillCard({ category, icon: iconName, color, glow, items, index }) {
  const Icon = iconMap[iconName] || Terminal;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative glass-card p-6 rounded-3xl overflow-hidden cursor-default h-full"
    >
      {/* Animated gradient border */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${color.includes('violet') ? 'rgba(140,92,245,0.08)' : color.includes('cyan') ? 'rgba(31,163,147,0.08)' : color.includes('emerald') ? 'rgba(16,185,129,0.08)' : color.includes('pink') ? 'rgba(244,103,156,0.08)' : 'rgba(245,166,35,0.08)'} 0%, transparent 70%)` }}
      />

      {/* Top glow line */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg ${glow} group-hover:shadow-xl transition-shadow duration-300`}>
          <Icon size={20} className="text-white" />
        </div>
        <div>
          <h3 className="font-sora font-bold text-ink-800 text-base">{category}</h3>
          <p className="font-mono text-xs text-ink-500">{items.length} technologies</p>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {items.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + i * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.1, y: -2 }}
            className="skill-pill"
          >
            {skill}
          </motion.div>
        ))}
      </div>

      {/* Bottom scan line */}
      <motion.div
        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100`}
        initial={{ width: '0%' }}
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

function TechCloud() {
  const allTech = [
    'Python', 'Flask', 'OpenCV', 'NLP',
    'Docker', 'Git', 'Keras', 'Machine Learning', 'LLMs',
    'Transformers', 'MediaPipe', 'REST APIs', 'Deep Learning', 'YOLO',
    'ResNet', 'GitHub', 'Jenkins', 'Java', 'C', 'MySQL',
    'AWS', 'Snowflake',
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-16 glass-card p-8 rounded-3xl"
    >
      <p className="font-mono text-xs text-ink-600 tracking-widest uppercase text-center mb-6 font-bold">Full Technology Stack</p>
      <div className="flex flex-wrap gap-2 justify-center">
        {allTech.map((tech, i) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03, duration: 0.4 }}
            whileHover={{ scale: 1.1, y: -3 }}
            className="skill-pill text-sm"
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-gradient-to-b from-transparent via-[#fbeed9]/60 to-transparent">
      <GradientOrb className="w-96 h-96 -bottom-32 -left-32 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(31,163,147,0.4) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-4">
          <div className="flex-1">
            <SectionHeader
              tag="Technical Skills"
              title={<>My <span className="gradient-text-alt">Expertise</span></>}
              subtitle="A curated stack of technologies I've mastered — from AI/ML pipelines to full-stack development. Swipe through the categories below!"
              centered={false}
            />
          </div>
          <div className="hidden lg:block w-32 opacity-90"><SkillsIllustration /></div>
        </div>

        {/* Skills slider */}
        <Carousel slideClassName="w-[85%] sm:w-1/2 lg:w-1/3">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} {...skill} index={i} />
          ))}
        </Carousel>

        <TechCloud />
      </div>
    </SectionWrapper>
  );
}
