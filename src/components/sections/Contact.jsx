import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Github, Linkedin, MapPin, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import SectionWrapper, { SectionHeader, GradientOrb } from '../ui/SectionWrapper';
import { ContactIllustration } from '../ui/Illustrations';

const CONTACT_EMAIL = 'Karthikav929@gmail.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    // Clear the error for this field as the user fixes it
    setErrors(er => (er[name] ? { ...er, [name]: null } : er));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.email.trim()) {
      next.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      // This regex-based check was the bug causing valid emails to silently fail before —
      // now it correctly validates standard email formats.
      next.email = 'Please enter a valid email address';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject';
    if (!form.message.trim()) next.message = 'Please write a short message';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      // Opens the user's own email client with everything pre-filled so the
      // message is actually delivered — no fake "sent" state with nothing behind it.
      const subjectLine = encodeURIComponent(`Portfolio Contact: ${form.subject}`);
      const bodyLine = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subjectLine}&body=${bodyLine}`;

      window.location.href = mailtoUrl;

      await new Promise(r => setTimeout(r, 900));
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <SectionWrapper id="contact">
      <GradientOrb className="w-96 h-96 top-0 left-0 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(255,125,92,0.5) 0%, transparent 70%)' }}
      />
      <GradientOrb className="w-96 h-96 bottom-0 right-0 opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(31,163,147,0.4) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <SectionHeader
              tag="Contact"
              title={<>Let's <span className="gradient-text">Connect</span></>}
              subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
              centered={false}
            />
          </div>
          <div className="hidden lg:block w-32 opacity-90"><ContactIllustration /></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact info cards */}
            {[
              { icon: Mail, label: 'Email', value: 'Karthikav929@gmail.com', href: 'mailto:Karthikav929@gmail.com', color: 'from-sunset-plum to-purple-600' },
              { icon: MapPin, label: 'Location', value: 'Tamil Nadu, India', href: null, color: 'from-sunset-teal to-cyan-600' },
              { icon: Github, label: 'GitHub', value: 'github.com/KARTHIKA-id12', href: 'https://github.com/KARTHIKA-id12', color: 'from-ink-600 to-ink-700' },
              { icon: Linkedin, label: 'LinkedIn', value: 'karthika-vijay', href: 'https://linkedin.com/in/karthika-vijay-846499326', color: 'from-blue-600 to-blue-700' },
            ].map(({ icon: Icon, label, value, href, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-5 rounded-2xl flex items-center gap-4 group border border-ink-800/5 hover:border-sunset-coral/30 transition-all duration-300"
                whileHover={{ x: 4 }}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <Icon size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-ink-500 uppercase tracking-wider font-bold">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer"
                      className="font-dm text-ink-700 text-sm hover:text-sunset-coral transition-colors truncate block font-semibold">
                      {value}
                    </a>
                  ) : (
                    <p className="font-dm text-ink-700 text-sm truncate font-semibold">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="glass-card p-5 rounded-2xl border border-emerald-500/25"
            >
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-400/50 flex-shrink-0" />
                <div>
                  <p className="font-sora font-bold text-ink-800 text-sm">Available for Work</p>
                  <p className="font-dm text-ink-500 text-xs mt-0.5 font-medium">Open to full-time, internship &amp; freelance</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8 rounded-3xl border border-ink-800/5 relative overflow-hidden">
              {/* Corner glow */}
              <div className="absolute top-0 right-0 w-48 h-48 opacity-15"
                style={{ background: 'radial-gradient(circle at top right, #8c5cf5, transparent)' }}
              />

              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.5 }}
                    className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle size={36} className="text-emerald-500" />
                  </motion.div>
                  <h3 className="font-sora font-bold text-2xl text-ink-800 mb-2">Message Sent!</h3>
                  <p className="font-dm text-ink-500 font-medium">Your email client just opened with the message ready — hit send there and I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5 relative z-10">
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 bg-red-500/10 border border-red-500/25 text-red-600 rounded-xl px-4 py-3 text-sm font-dm font-semibold"
                    >
                      <AlertCircle size={16} className="flex-shrink-0" />
                      Please fix the highlighted fields below.
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-mono text-xs text-ink-500 uppercase tracking-wider block mb-2 font-bold">Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`input-glow w-full px-4 py-3 text-sm ${errors.name ? 'input-error' : ''}`}
                      />
                      {errors.name && <p className="text-red-600 text-xs mt-1.5 font-semibold">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="font-mono text-xs text-ink-500 uppercase tracking-wider block mb-2 font-bold">Email</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`input-glow w-full px-4 py-3 text-sm ${errors.email ? 'input-error' : ''}`}
                      />
                      {errors.email && <p className="text-red-600 text-xs mt-1.5 font-semibold">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-ink-500 uppercase tracking-wider block mb-2 font-bold">Subject</label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className={`input-glow w-full px-4 py-3 text-sm ${errors.subject ? 'input-error' : ''}`}
                    />
                    {errors.subject && <p className="text-red-600 text-xs mt-1.5 font-semibold">{errors.subject}</p>}
                  </div>
                  <div>
                    <label className="font-mono text-xs text-ink-500 uppercase tracking-wider block mb-2 font-bold">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className={`input-glow w-full px-4 py-3 text-sm resize-none ${errors.message ? 'input-error' : ''}`}
                    />
                    {errors.message && <p className="text-red-600 text-xs mt-1.5 font-semibold">{errors.message}</p>}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-4 relative overflow-hidden disabled:opacity-70"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-ink-800/30 border-t-ink-800 rounded-full"
                        />
                        <span className="relative z-10">Opening your email app...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} className="relative z-10" />
                        <span className="relative z-10">Send Message</span>
                        <Sparkles size={15} className="relative z-10 opacity-70" />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
