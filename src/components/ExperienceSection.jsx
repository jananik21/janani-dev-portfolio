import { motion } from 'framer-motion';
import { useSectionInView } from '../hooks/useAnimations';

const experiences = [
  {
    role: 'Software Development Engineer',
    company: 'Trustt (Formerly Novopay)',
    location: 'Bengaluru',
    period: 'Feb 2024 – Present',
    type: 'Full-time',
    color: 'primary',
    description:
      'Leading backend development of critical microservices for high-volume digital transaction processing in a fast-paced fintech environment.',
    points: [
      'Designed and developed scalable microservices for high-volume digital transaction processing using Java and Spring Boot',
      'Improved API response time by ~25% through SQL query optimization, indexing strategies, and backend performance tuning',
      'Built event-driven workflows using Apache Kafka to enable asynchronous processing and improve system throughput',
      'Developed scheduled batch jobs and distributed backend processing services for critical business operations',
      'Implemented logging, monitoring, and debugging mechanisms to improve production stability and fault tolerance',
      'Collaborated with Product, QA, and DevOps teams in Agile environment to deliver production-grade features',
    ],
    tech: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Jenkins'],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'OneYes InfoTech Solutions',
    location: 'Chennai',
    period: 'Sep 2023 – Jan 2024',
    type: 'Internship',
    color: 'accent',
    description:
      'Contributed to backend development of a Learning Management System with enterprise-grade standards.',
    points: [
      'Developed backend modules for Learning Management System using Spring Boot and Hibernate',
      'Designed and implemented REST APIs and optimized database schema for better performance',
      'Improved API response efficiency by identifying and resolving backend bottlenecks',
      'Worked in an Agile environment to deliver end-to-end features with frontend integration',
    ],
    tech: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs', 'Git'],
  },
  {
    role: 'Bachelor of Engineering (Agri)',
    company: 'Rathinam Technical Campus',
    location: 'Coimbatore',
    period: '2020 – 2024',
    type: 'Education',
    color: 'cyan',
    description:
      'Graduated with a strong academic record while building a foundation in software engineering.',
    points: [
      'CGPA: 8.62 — Consistently maintained a strong academic record',
      'Developed multiple backend projects using Java and Spring Boot alongside academics',
      'Built strong foundations in Data Structures, OOP, and System Design',
      'Self-taught advanced backend concepts including microservices, Kafka, and distributed systems',
    ],
    tech: ['Java', 'DSA', 'OOP', 'System Design', 'Spring Boot'],
  },
];

const colorMap = {
  primary: { badge: 'bg-primary/10 text-primary border-primary/15', dot: 'bg-primary', glow: 'shadow-primary/20' },
  accent: { badge: 'bg-accent/10 text-accent border-accent/15', dot: 'bg-accent', glow: 'shadow-accent/20' },
  cyan: { badge: 'bg-cyan/10 text-cyan border-cyan/15', dot: 'bg-cyan', glow: 'shadow-cyan/20' },
};

const ExperienceSection = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="experience" className="relative py-28 lg:py-36 px-5">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">Career Journey</span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-accent/20 to-transparent" />

          {experiences.map((exp, i) => {
            const c = colorMap[exp.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.2, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
                className={`relative pl-10 md:pl-0 mb-14 last:mb-0 md:w-[calc(50%-20px)] ${
                  i % 2 === 0 ? 'md:mr-auto md:pr-4' : 'md:ml-auto md:pl-4'
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute top-3 w-[15px] h-[15px] rounded-full border-[3px] border-dark bg-dark z-10 ${
                  i % 2 === 0 ? 'left-0 md:left-auto md:-right-[28px]' : 'left-0 md:-left-[28px]'
                }`}>
                  <div className={`absolute inset-0.5 rounded-full ${c.dot} shadow-lg ${c.glow}`} />
                </div>

                <div className="group p-6 lg:p-7 rounded-2xl glass-card-hover">
                  <div className="flex items-center gap-2.5 mb-4 flex-wrap">
                    <span className={`px-3 py-1 text-[11px] font-semibold rounded-full border ${c.badge}`}>
                      {exp.type}
                    </span>
                    <span className="text-gray-600 text-xs font-mono">{exp.period}</span>
                  </div>

                  <h3 className="text-base lg:text-lg font-display font-bold text-white mb-1 leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-primary text-[13px] font-medium mb-0.5">{exp.company}</p>
                  <p className="text-gray-600 text-xs mb-3">{exp.location}</p>
                  <p className="text-gray-400 text-[13px] leading-relaxed mb-4">{exp.description}</p>

                  <ul className="space-y-2.5 mb-5">
                    {exp.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-gray-400 text-[13px] leading-relaxed">
                        <span className="text-primary mt-[7px] shrink-0">
                          <svg width="6" height="6" viewBox="0 0 6 6"><rect width="6" height="6" rx="1.5" fill="currentColor" /></svg>
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-2 py-1 text-[11px] font-mono rounded-md bg-white/[0.03] text-gray-600 border border-white/[0.04]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
