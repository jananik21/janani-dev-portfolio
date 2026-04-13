import { motion } from 'framer-motion';
import {
  SiSpringboot,
  SiApachekafka,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiJenkins,
  SiHibernate,
  SiApachemaven,
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';
import { HiOutlineCube } from 'react-icons/hi';
import { useSectionInView, staggerItem } from '../hooks/useAnimations';

const skills = [
  { name: 'Java', level: 92, icon: FaJava, color: '#f89820', desc: 'Core Java, OOP, Concurrency, Streams' },
  { name: 'Spring Boot', level: 90, icon: SiSpringboot, color: '#6DB33F', desc: 'REST APIs, Security, Data JPA' },
  { name: 'Microservices', level: 85, icon: HiOutlineCube, color: '#8B5CF6', desc: 'Distributed systems, fault tolerance' },
  { name: 'Apache Kafka', level: 82, icon: SiApachekafka, color: '#64748b', desc: 'Event streaming, async processing' },
  { name: 'REST APIs', level: 90, icon: TbApi, color: '#3B82F6', desc: 'Design, versioning, performance' },
  { name: 'Hibernate', level: 85, icon: SiHibernate, color: '#59666C', desc: 'ORM, query optimization, caching' },
  { name: 'PostgreSQL', level: 85, icon: SiPostgresql, color: '#336791', desc: 'Query optimization, indexing' },
  { name: 'Docker', level: 78, icon: SiDocker, color: '#2496ED', desc: 'Containerization, deployment' },
  { name: 'Jenkins / CI/CD', level: 76, icon: SiJenkins, color: '#D24939', desc: 'Pipeline automation, deployment' },
  { name: 'Git & Maven', level: 88, icon: SiGit, color: '#F05032', desc: 'Version control, build management' },
  { name: 'AWS', level: 72, icon: FaAws, color: '#FF9900', desc: 'EC2, S3, RDS, cloud infrastructure' },
  { name: 'Maven', level: 85, icon: SiApachemaven, color: '#C71A36', desc: 'Dependency & build lifecycle' },
];

const SkillCard = ({ skill, isInView, index }) => {
  const Icon = skill.icon;

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -5, transition: { duration: 0.3 } }}
      className="group relative p-5 rounded-xl glass-card-hover overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${skill.color}08, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
            style={{ backgroundColor: `${skill.color}12`, boxShadow: `0 0 0 0 ${skill.color}00` }}
          >
            <Icon size={17} style={{ color: skill.color }} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-white font-semibold text-[13px]">{skill.name}</h3>
            <p className="text-gray-600 text-[11px] truncate">{skill.desc}</p>
          </div>
          <span className="text-[11px] text-gray-600 font-mono tabular-nums">{skill.level}%</span>
        </div>

        <div className="relative h-1 bg-white/[0.04] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{ delay: 0.4 + index * 0.06, duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color}66)`,
              boxShadow: `0 0 12px ${skill.color}30`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="skills" className="relative py-28 lg:py-36 px-5">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">Tech Stack</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit honed through 2+ years of building production-grade
            backend systems and distributed architectures.
          </p>
        </motion.div>

        <motion.div
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={{ animate: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
        >
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} isInView={isInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
