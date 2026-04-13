import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { useSectionInView, staggerItem } from '../hooks/useAnimations';

const projects = [
  {
    title: 'Generic AI-Based Recommendation System',
    description:
      'Built a scalable backend recommendation engine supporting multiple domains — movies, songs, food, products, and books. Implemented collaborative filtering using Euclidean similarity with cold-start handling via popularity-based fallback.',
    detail: 'Enhanced with hybrid ML by integrating DL4J CNN embeddings and cosine similarity for image-based recommendations.',
    tech: ['Java', 'Spring Boot', 'DL4J', 'REST APIs', 'CNN', 'Cosine Similarity'],
    github: 'https://github.com/jananik21/recommendation-system',
    highlights: ['Multi-domain', 'Hybrid ML + DL', 'Cold-start handling'],
    gradient: 'from-primary/10 to-accent/10',
  },
  {
    title: 'Fintech Microservices – Transaction Processing',
    description:
      'Developed distributed microservices for high-volume financial transaction processing at Trustt. Implemented Kafka-based event-driven communication for scalability and async processing.',
    detail: 'Improved performance through SQL optimization and ensured fault tolerance with comprehensive monitoring.',
    tech: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Jenkins'],
    github: 'https://github.com/jananik21',
    highlights: ['High-volume', 'Event-driven', 'Production-grade'],
    gradient: 'from-accent/10 to-cyan/10',
  },
  {
    title: 'Learning Management System – Backend',
    description:
      'Developed backend modules for a Learning Management System at OneYes InfoTech. Designed REST APIs with optimized database schema for better performance.',
    detail: 'Improved API efficiency by resolving backend bottlenecks. Delivered end-to-end features in Agile workflow.',
    tech: ['Java', 'Spring Boot', 'Hibernate', 'REST APIs', 'MySQL'],
    github: 'https://github.com/jananik21',
    highlights: ['Full-stack delivery', 'Schema optimization', 'Agile'],
    gradient: 'from-cyan/10 to-primary/10',
  },
  {
    title: 'Batch Processing & Scheduled Jobs Engine',
    description:
      'Designed scheduled batch jobs and distributed backend processing services for critical business operations at Trustt with reliable fault-tolerant pipelines.',
    detail: 'Implemented logging, monitoring, and debugging mechanisms for production stability.',
    tech: ['Java', 'Spring Boot', 'Spring Batch', 'PostgreSQL', 'Kafka', 'Docker'],
    github: 'https://github.com/jananik21',
    highlights: ['Batch processing', 'Fault-tolerant', 'Production'],
    gradient: 'from-primary/10 to-accent/10',
  },
];

const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlightX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const spotlightY = useSpring(mouseY, { stiffness: 200, damping: 30 });

  const handleMouse = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={staggerItem}
      whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.25, 0.4, 0.25, 1] } }}
      onMouseMove={handleMouse}
      className="group relative rounded-2xl glass-card-hover overflow-hidden"
    >
      {/* Spotlight effect on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(59,130,246,0.06), transparent 60%)`
          ),
        }}
      />

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-7 lg:p-8">
        <div className="flex items-start justify-between mb-5">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="flex gap-2">
            {[
              { icon: FiGithub, href: project.github },
              { icon: FiExternalLink, href: project.github },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-primary/[0.06] transition-all duration-200"
                whileHover={{ scale: 1.1 }}
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </div>
        </div>

        <h3 className="text-lg font-display font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
          {project.title}
        </h3>

        <p className="text-gray-400 text-[13px] leading-relaxed mb-2">{project.description}</p>
        <p className="text-gray-500 text-[13px] leading-relaxed mb-5">{project.detail}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.highlights.map((h) => (
            <span
              key={h}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-cyan/[0.08] text-cyan/90 border border-cyan/[0.12]"
            >
              {h}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-white/[0.03] text-gray-500 border border-white/[0.04]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="projects" className="relative py-28 lg:py-36 px-5">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/[0.025] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-grade systems and personal projects focused on scalability,
            performance, and clean architecture.
          </p>
        </motion.div>

        <motion.div
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={{ animate: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
          className="grid md:grid-cols-2 gap-5"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
