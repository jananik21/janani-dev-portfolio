import { motion } from 'framer-motion';
import { FiZap, FiShield, FiTrendingUp, FiAward, FiCpu, FiLayers } from 'react-icons/fi';
import { useSectionInView, staggerItem } from '../hooks/useAnimations';

const achievements = [
  {
    icon: FiZap,
    metric: '~25%',
    title: 'Faster API Response',
    description: 'Optimized critical API endpoints through SQL tuning, indexing, and backend performance optimization at Trustt.',
    gradient: 'from-amber-500/10 to-orange-500/10',
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-400',
  },
  {
    icon: FiCpu,
    metric: 'High-Vol',
    title: 'Transaction Processing',
    description: 'Designed scalable microservices handling high-volume digital transactions for mission-critical fintech operations.',
    gradient: 'from-violet-500/10 to-purple-500/10',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-400',
  },
  {
    icon: FiShield,
    metric: 'Kafka',
    title: 'Event-Driven Architecture',
    description: 'Built Kafka-based event-driven workflows for async processing, improving throughput and system reliability.',
    gradient: 'from-emerald-500/10 to-green-500/10',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
  },
  {
    icon: FiTrendingUp,
    metric: 'Prod',
    title: 'Production Stability',
    description: 'Implemented logging, monitoring, and debugging mechanisms improving stability across backend services.',
    gradient: 'from-blue-500/10 to-cyan-500/10',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
  },
  {
    icon: FiLayers,
    metric: 'Hybrid',
    title: 'AI Recommendation Engine',
    description: 'Built hybrid recommendation system combining collaborative filtering with DL4J CNN embeddings across multiple domains.',
    gradient: 'from-pink-500/10 to-rose-500/10',
    iconBg: 'bg-pink-500/10',
    iconColor: 'text-pink-400',
  },
  {
    icon: FiAward,
    metric: '8.62',
    title: 'Strong Academics',
    description: 'Graduated with 8.62 CGPA while self-teaching microservices, Kafka, and distributed systems.',
    gradient: 'from-yellow-500/10 to-amber-500/10',
    iconBg: 'bg-yellow-500/10',
    iconColor: 'text-yellow-400',
  },
];

const AchievementsSection = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="achievements" className="relative py-28 lg:py-36 px-5">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan/[0.02] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">Impact</span>
          <h2 className="section-title">
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            Measurable impact delivered through engineering excellence and a relentless
            focus on performance and reliability.
          </p>
        </motion.div>

        <motion.div
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={{ animate: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {achievements.map((a) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                variants={staggerItem}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="group relative p-6 rounded-xl glass-card-hover overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${a.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-10 h-10 rounded-xl ${a.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={a.iconColor} size={18} />
                    </div>
                    <span className="text-2xl lg:text-3xl font-display font-bold text-white glow-text">
                      {a.metric}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2">{a.title}</h3>
                  <p className="text-gray-500 text-[13px] leading-relaxed">{a.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsSection;
