import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend, FiPhone, FiCheck } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';
import { useSectionInView, staggerItem } from '../hooks/useAnimations';

// ──────────────────────────────────────────────────────────
// EmailJS Configuration (OPTIONAL — for direct inbox delivery)
// If you have EmailJS keys, fill them in and set USE_EMAILJS = true.
// Otherwise the form uses Web3Forms which works out of the box.
// ──────────────────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY = '2555a19e-ff7e-4137-b9c4-fb99a97e72ae';
// Get your free access key at https://web3forms.com (no signup, just enter your email)
// ──────────────────────────────────────────────────────────

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'jananikuppuraj@gmail.com', href: 'mailto:jananikuppuraj@gmail.com' },
  { icon: FiPhone, label: 'Phone', value: '+91 7538831121', href: 'tel:+917538831121' },
  { icon: FiMapPin, label: 'Location', value: 'Bellandur, Bengaluru', href: null },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/jananik21', href: 'https://github.com/jananik21' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/jananik21', href: 'https://linkedin.com/in/jananik21' },
  { icon: SiHackerrank, label: 'HackerRank', value: 'hackerrank.com/jananikuppuraj', href: 'https://hackerrank.com/jananikuppuraj' },
];

const ContactSection = () => {
  const { ref, isInView } = useSectionInView();
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY') {
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(
        `Hi Janani,\n\n${formData.message}\n\n— ${formData.name}\n${formData.email}`
      );
      window.open(`mailto:jananikuppuraj@gmail.com?subject=${subject}&body=${body}`, '_self');
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed');
      }
    } catch {
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 4000);
  };

  const buttonContent = {
    idle: <><span>Send Message</span> <FiSend size={14} /></>,
    sending: <><span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>,
    success: <><FiCheck size={16} /> Message Sent!</>,
    error: <><span>Failed — Try Again</span></>,
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 px-5">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Interested in working together or have an exciting opportunity?
            I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-14">
          {/* Contact info */}
          <motion.div
            initial="initial"
            animate={isInView ? 'animate' : 'initial'}
            variants={{ animate: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
            className="lg:col-span-2 space-y-3"
          >
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <motion.div
                key={label}
                variants={staggerItem}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="group flex items-center gap-4 p-4 rounded-xl glass-card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/[0.08] flex items-center justify-center group-hover:bg-primary/[0.12] transition-colors duration-300 shrink-0">
                  <Icon className="text-primary" size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-600 text-[11px] uppercase tracking-wider font-medium">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-white text-[13px] font-medium hover:text-primary transition-colors truncate block">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white text-[13px] font-medium">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              variants={staggerItem}
              className="p-5 rounded-xl bg-gradient-to-r from-primary/[0.05] to-accent/[0.05] border border-white/[0.04]"
            >
              <p className="text-gray-400 text-[13px] leading-relaxed">
                I&apos;m currently open to <span className="text-white font-semibold">SDE 2</span> and{' '}
                <span className="text-white font-semibold">Backend Engineer</span> roles.
                If you have an exciting opportunity, don&apos;t hesitate to reach out!
              </p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            ref={formRef}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-7 lg:p-8 rounded-2xl glass-card"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-[13px] font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder-gray-700 focus:border-primary/30 focus:ring-1 focus:ring-primary/20 focus:bg-white/[0.04] outline-none transition-all duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[13px] font-medium text-gray-400 mb-2">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder-gray-700 focus:border-primary/30 focus:ring-1 focus:ring-primary/20 focus:bg-white/[0.04] outline-none transition-all duration-300"
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[13px] font-medium text-gray-400 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white text-sm placeholder-gray-700 focus:border-primary/30 focus:ring-1 focus:ring-primary/20 focus:bg-white/[0.04] outline-none transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className={`group relative w-full py-3.5 rounded-xl font-semibold text-sm text-white overflow-hidden transition-opacity ${
                  status === 'sending' ? 'opacity-80' : ''
                }`}
                whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                whileTap={status === 'idle' ? { scale: 0.98 } : {}}
              >
                <div className={`absolute inset-0 rounded-xl ${
                  status === 'success'
                    ? 'bg-emerald-500'
                    : status === 'error'
                    ? 'bg-red-500/80'
                    : 'bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-gradient-shift'
                }`} />
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl opacity-0 group-hover:opacity-50 blur-2xl transition-opacity duration-500" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {buttonContent[status]}
                </span>
              </motion.button>

              {status === 'error' && (
                <p className="text-red-400/80 text-xs text-center">
                  Something went wrong. You can also email me directly at{' '}
                  <a href="mailto:jananikuppuraj@gmail.com" className="underline hover:text-red-300">
                    jananikuppuraj@gmail.com
                  </a>
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
