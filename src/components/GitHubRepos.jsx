import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar, FiGitBranch, FiCode, FiLoader } from 'react-icons/fi';
import { useSectionInView, staggerItem } from '../hooks/useAnimations';

const GITHUB_USERNAME = 'jananik21';

const langColors = {
  Java: '#b07219',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Kotlin: '#A97BFF',
  Go: '#00ADD8',
  Rust: '#dea584',
  C: '#555555',
  'C++': '#f34b7d',
  Jupyter: '#DA5B0B',
};

const GitHubRepos = () => {
  const { ref, isInView } = useSectionInView();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const [reposRes, profileRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        ]);

        if (!reposRes.ok || !profileRes.ok) throw new Error('Failed to fetch');

        const reposData = await reposRes.json();
        const profileData = await profileRes.json();

        const filtered = reposData
          .filter((r) => !r.fork && !r.archived)
          .sort((a, b) => (b.stargazers_count + b.forks_count) - (a.stargazers_count + a.forks_count))
          .slice(0, 6);

        setRepos(filtered);
        setProfile(profileData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHub();
  }, []);

  return (
    <section id="github" className="relative py-28 lg:py-36 px-5">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-primary/[0.02] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="section-heading"
        >
          <span className="section-label">Open Source</span>
          <h2 className="section-title">
            GitHub <span className="gradient-text">Repositories</span>
          </h2>
          <p className="section-subtitle">
            Live from the GitHub API — my latest repositories and open-source contributions.
          </p>
        </motion.div>

        {/* GitHub profile stats */}
        {profile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="flex items-center justify-center gap-6 sm:gap-10 mb-14 flex-wrap"
          >
            {[
              { value: profile.public_repos, label: 'Repositories' },
              { value: profile.followers, label: 'Followers' },
              { value: profile.following, label: 'Following' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-display font-bold text-white glow-text">{value}</div>
                <div className="text-gray-500 text-xs mt-1 font-medium">{label}</div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <FiLoader className="text-primary animate-spin" size={28} />
            <span className="ml-3 text-gray-400 text-sm">Fetching repositories...</span>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-sm mb-4">Unable to load repositories right now.</p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-primary bg-primary/10 border border-primary/15 hover:bg-primary/15 transition-all duration-300"
            >
              <FiGithub size={16} />
              View on GitHub
            </a>
          </div>
        )}

        {/* Repos grid */}
        {!loading && !error && repos.length > 0 && (
          <motion.div
            initial="initial"
            animate={isInView ? 'animate' : 'initial'}
            variants={{ animate: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {repos.map((repo) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                variants={staggerItem}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="group relative p-6 rounded-xl glass-card-hover overflow-hidden block"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/[0.08] flex items-center justify-center group-hover:bg-primary/[0.12] transition-colors duration-300">
                      <FiGithub className="text-primary" size={16} />
                    </div>
                    <FiExternalLink className="text-gray-600 group-hover:text-primary transition-colors duration-300" size={14} />
                  </div>

                  {/* Name */}
                  <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-primary transition-colors duration-300 truncate">
                    {repo.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-[12px] leading-relaxed mb-4 line-clamp-2 min-h-[36px]">
                    {repo.description || 'No description available'}
                  </p>

                  {/* Meta row */}
                  <div className="flex items-center gap-4 text-[11px] text-gray-600">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: langColors[repo.language] || '#8b8b8b' }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="flex items-center gap-1">
                        <FiStar size={11} />
                        {repo.stargazers_count}
                      </span>
                    )}
                    {repo.forks_count > 0 && (
                      <span className="flex items-center gap-1">
                        <FiGitBranch size={11} />
                        {repo.forks_count}
                      </span>
                    )}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}

        {/* View all link */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 text-center"
          >
            <motion.a
              href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-[13px] font-semibold text-gray-300 border border-white/10 hover:border-white/20 hover:bg-white/[0.03] hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiGithub size={16} />
              View All Repositories
              <FiExternalLink size={13} className="text-gray-500" />
            </motion.a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GitHubRepos;
