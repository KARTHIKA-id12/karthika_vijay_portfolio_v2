import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import SectionWrapper, { SectionHeader, GradientOrb } from '../ui/SectionWrapper';
import ProjectBook from '../ui/ProjectBook';
import { ProjectsIllustration } from '../ui/Illustrations';
import { projects } from '../../data/portfolio';

const categories = ['All', 'AI / ML', 'NLP', 'LLM', 'Computer Vision', 'Deep Learning', 'Healthcare AI'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <SectionWrapper id="projects">
      <GradientOrb className="w-96 h-96 top-20 right-0 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(244,103,156,0.4) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <SectionHeader
              tag="Portfolio"
              title={<>Featured <span className="gradient-text">Projects</span></>}
              subtitle="A collection of AI and full-stack projects built with passion, precision, and purpose. Open the book below and flip through!"
              centered={false}
            />
          </div>
          <div className="hidden lg:block w-32 opacity-90"><ProjectsIllustration /></div>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={`font-mono text-xs px-5 py-2.5 rounded-full border transition-all duration-300 font-bold ${
                activeFilter === cat
                  ? 'bg-sunset-coral border-sunset-coral text-white shadow-lg shadow-sunset-coral/30'
                  : 'bg-transparent border-ink-800/10 text-ink-500 hover:border-sunset-coral/40 hover:text-sunset-coral'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Project diary / flip book */}
        <ProjectBook key={activeFilter} projects={filtered} />

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/KARTHIKA-id12"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Github size={16} />
            View All on GitHub
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

