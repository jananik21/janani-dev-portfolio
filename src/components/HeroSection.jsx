import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiChevronDown, FiDownload } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';

const roles = [
  'Java Backend Engineer',
  'Microservices Developer',
  'Spring Boot Specialist',
  'Event-Driven Architect',
];

const ease = [0.25, 0.4, 0.25, 1];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((p) => (p + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
        isDeleting ? 35 : 70
      );
    }
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socials = [
    { icon: FiGithub, href: 'https://github.com/jananik21', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/in/jananik21', label: 'LinkedIn' },
    { icon: SiHackerrank, href: 'https://hackerrank.com/jananikuppuraj', label: 'HackerRank' },
    { icon: FiMail, href: 'mailto:jananikuppuraj@gmail.com', label: 'Email' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-5 overflow-hidden">
      {/* Ambient glow behind hero */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/[0.06] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[300px] bg-accent/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.06] text-[13px] font-medium text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-display font-bold leading-[1.1] tracking-tight"
        >
          <span className="text-white">Hi, I&apos;m </span>
          <span className="gradient-text">Janani Kuppuraj</span>
        </motion.h1>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="mt-5 h-9 flex items-center justify-center"
        >
          <span className="text-lg sm:text-xl md:text-2xl font-display font-medium text-gray-300">
            {text}
          </span>
          <span className="inline-block w-[2px] h-6 ml-1 bg-primary rounded-full animate-pulse" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mt-7 text-[15px] sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
        >
          Building scalable, high-performance backend systems with Java, Spring Boot,
          Kafka, and cloud-native architectures. Passionate about clean code, system design,
          and turning complex problems into elegant solutions.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.65, ease }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <motion.a
            href="#projects"
            onClick={(e) => scrollTo(e, '#projects')}
            className="group relative px-7 py-3 rounded-xl font-semibold text-sm text-white overflow-hidden"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-gradient-shift rounded-xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl opacity-0 group-hover:opacity-60 blur-2xl transition-opacity duration-500" />
            <span className="relative z-10">View Projects</span>
          </motion.a>

          <motion.a
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="px-7 py-3 rounded-xl font-semibold text-sm text-gray-300 border border-white/10 hover:border-white/20 hover:bg-white/[0.03] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Contact Me
          </motion.a>

          <motion.a
            href="/Janani_Kuppuraj_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm text-gray-300 border border-white/10 hover:border-accent/25 hover:bg-accent/[0.04] hover:text-accent transition-all duration-300"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <FiDownload size={15} />
            Resume
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85, ease }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          {socials.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] text-gray-500 hover:text-primary hover:border-primary/20 hover:bg-primary/[0.04] transition-all duration-300"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              aria-label={label}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => scrollTo(e, '#about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 hover:text-gray-400 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll down"
      >
        <span className="text-[11px] font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FiChevronDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
