import { motion } from 'framer-motion';
import { FiCode, FiServer, FiZap, FiDatabase } from 'react-icons/fi';
import { useSectionInView, staggerItem } from '../hooks/useAnimations';

const highlights = [
  { icon: FiCode, label: 'Clean Code', desc: 'OOP, SOLID & design patterns', accent: 'primary' },
  { icon: FiServer, label: 'Microservices', desc: 'Distributed system architecture', accent: 'accent' },
  { icon: FiZap, label: 'Performance', desc: 'Query optimization & tuning', accent: 'cyan' },
  { icon: FiDatabase, label: 'Event-Driven', desc: 'Kafka & async processing', accent: 'primary' },
];

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '8.62', label: 'CGPA' },
  { value: '~25%', label: 'API Speed Boost' },
];

const accentMap = {
  primary: { bg: 'bg-primary/10', text: 'text-primary', border: 'hover:border-primary/20' },
  accent: { bg: 'bg-accent/10', text: 'text-accent', border: 'hover:border-accent/20' },
  cyan: { bg: 'bg-cyan/10', text: 'text-cyan', border: 'hover:border-cyan/20' },
};

const AboutSection = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="about" className="relative py-28 lg:py-36 px-5">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Crafting Robust <span className="gradient-text">Backend Solutions</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="relative p-8 lg:p-10 rounded-2xl glass-card">
              <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

              <div className="space-y-5">
                <p className="text-gray-300 leading-[1.8] text-[15px]">
                  I&apos;m a <span className="text-white font-semibold">Software Development Engineer</span> with
                  over 2 years of experience designing and developing scalable backend systems,
                  microservices, and event-driven applications using Java and Spring Boot.
                  Currently working as an <span className="text-primary font-semibold">SDE at Trustt (formerly Novopay)</span> in
                  Bengaluru.
                </p>
                <p className="text-gray-300 leading-[1.8] text-[15px]">
                  I specialize in building high-performance APIs, optimizing SQL queries, and
                  supporting high-volume transaction processing systems in production. I have
                  strong hands-on experience with Kafka-based event-driven architecture,
                  Docker, Jenkins, CI/CD pipelines, and distributed systems.
                </p>
                <p className="text-gray-400/80 leading-[1.8] text-[15px]">
                  I&apos;m proficient in backend performance tuning, system reliability, and
                  production debugging in Agile environments. I believe in building software
                  that scales gracefully and is a joy to maintain.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {['Java', 'Spring Boot', 'Microservices', 'Kafka', 'REST APIs', 'PostgreSQL', 'Docker'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/[0.04] text-gray-400 border border-white/[0.06]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Cards + Stats */}
          <div className="space-y-4">
            <motion.div
              initial="initial"
              animate={isInView ? 'animate' : 'initial'}
              variants={{ animate: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
              className="grid grid-cols-2 gap-3.5"
            >
              {highlights.map(({ icon: Icon, label, desc, accent }) => {
                const a = accentMap[accent];
                return (
                  <motion.div
                    key={label}
                    variants={staggerItem}
                    whileHover={{ y: -4, transition: { duration: 0.3 } }}
                    className={`group p-5 lg:p-6 rounded-xl glass-card-hover ${a.border}`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${a.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={a.text} size={18} />
                    </div>
                    <h3 className="text-white font-semibold text-sm mb-1">{label}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
              className="p-6 rounded-xl bg-gradient-to-r from-primary/[0.06] via-accent/[0.04] to-cyan/[0.06] border border-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                {stats.map(({ value, label }, i) => (
                  <div key={label} className="flex items-center gap-4">
                    {i > 0 && <div className="w-px h-8 bg-white/[0.06] hidden sm:block" />}
                    <div className="text-center flex-1 px-2">
                      <div className="text-2xl lg:text-3xl font-display font-bold text-white glow-text">{value}</div>
                      <div className="text-gray-500 text-xs mt-1.5 font-medium">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
