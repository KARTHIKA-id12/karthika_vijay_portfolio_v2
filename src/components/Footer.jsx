import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, ChefHat, Sparkles, ArrowUp, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-[#fbeed9] border-t border-ink-800/5 overflow-hidden">
      {/* Glow divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-sunset-coral/50 to-transparent" />

      {/* Aurora bg */}
      <div className="absolute inset-0 aurora-bg opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sunset-coral to-sunset-gold flex items-center justify-center shadow-lg shadow-sunset-coral/30">
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="font-sora font-bold text-ink-800 text-xl">
                KV<span className="text-sunset-coral">.</span>
              </span>
            </div>
            <p className="font-dm text-ink-600 text-sm leading-relaxed max-w-xs font-medium">
              AI Engineer & Full Stack Developer passionate about building intelligent, scalable, and beautiful applications.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-4 font-bold">Navigation</p>
            <div className="grid grid-cols-2 gap-2">
              {['About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact'].map(link => (
                <button
                  key={link}
                  onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  className="nav-link text-ink-600 text-sm text-left hover:text-sunset-coral transition-colors font-dm font-semibold"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-4 font-bold">Connect</p>
            <div className="flex gap-3">
              {[
                { Icon: Github, href: personalInfo.links.github, label: 'GitHub' },
                { Icon: Linkedin, href: personalInfo.links.linkedin, label: 'LinkedIn' },
                { Icon: Code2, href: personalInfo.links.leetcode, label: 'LeetCode' },
                { Icon: ChefHat, href: personalInfo.links.codechef, label: 'CodeChef' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-ink-500 hover:text-ink-800 hover:border-sunset-coral/40 transition-all duration-300"
                  whileHover={{ scale: 1.12, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
            <div className="mt-5">
              <a
                href="mailto:Karthikav929@gmail.com"
                className="font-dm text-sm text-ink-600 hover:text-sunset-coral transition-colors font-semibold"
              >
                Karthikav929@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-ink-800/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-dm text-ink-500 text-sm flex items-center gap-1.5 font-medium"
          >
            © {year} Karthika V — Built with
            <Heart size={13} className="text-sunset-coral fill-sunset-coral animate-pulse" />
            and React
          </motion.p>

          <motion.button
            onClick={scrollTop}
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-ink-500 hover:text-sunset-coral hover:border-sunset-coral/40 transition-all duration-300"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
