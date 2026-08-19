import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, ChefHat, ArrowUpRight, ExternalLink } from 'lucide-react';
import SectionWrapper, { SectionHeader } from '../ui/SectionWrapper';
import { codingProfiles } from '../../data/portfolio';

const iconMap = { Github, Linkedin, Code2, ChefHat };

function ProfileCard({ name, handle, url, icon: iconName, gradient, glow, desc, index }) {
  const Icon = iconMap[iconName] || Code2;

  const brandStyles = {
    GitHub: 'hover:border-ink-600/40 hover:shadow-ink-600/10',
    LinkedIn: 'hover:border-blue-500/40 hover:shadow-blue-500/10',
    LeetCode: 'hover:border-sunset-gold/40 hover:shadow-sunset-gold/10',
    CodeChef: 'hover:border-sunset-pink/40 hover:shadow-sunset-pink/10',
  }[name] || 'hover:border-sunset-plum/40 hover:shadow-sunset-plum/10';

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className={`group relative glass-card p-7 rounded-3xl overflow-hidden border border-ink-800/5 transition-all duration-500 block hover:-translate-y-2 hover:shadow-2xl ${brandStyles}`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} />

      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at top right, ${gradient.includes('gray') ? 'rgba(107,86,54,0.12)' : gradient.includes('blue') ? 'rgba(59,130,246,0.12)' : gradient.includes('amber') ? 'rgba(245,166,35,0.12)' : 'rgba(244,63,94,0.12)'}, transparent)` }}
      />

      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
        <Icon size={24} className="text-white" />
      </div>

      {/* Platform name */}
      <h3 className="font-sora font-bold text-ink-800 text-xl mb-1 group-hover:text-sunset-coral transition-colors">{name}</h3>
      <p className="font-mono text-sunset-coral text-sm mb-3">{handle}</p>
      <p className="font-dm text-ink-600 text-sm mb-5 leading-relaxed font-medium">{desc}</p>

      {/* Link button */}
      <div className="flex items-center gap-2 text-ink-500 group-hover:text-ink-800 transition-colors">
        <ExternalLink size={14} />
        <span className="font-mono text-xs">Visit Profile</span>
        <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </div>
    </motion.a>
  );
}

export default function CodingProfiles() {
  return (
    <SectionWrapper id="profiles" className="bg-gradient-to-b from-transparent via-[#fbeed9]/60 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          tag="Coding Profiles"
          title={<>Find Me <span className="gradient-text">Online</span></>}
          subtitle="Consistent problem-solver across competitive programming and open-source platforms."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {codingProfiles.map((profile, i) => (
            <ProfileCard key={profile.name} {...profile} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
