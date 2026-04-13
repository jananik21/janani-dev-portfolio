import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';

const socials = [
  { icon: FiGithub, href: 'https://github.com/jananik21', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/jananik21', label: 'LinkedIn' },
  { icon: SiHackerrank, href: 'https://hackerrank.com/jananikuppuraj', label: 'HackerRank' },
  { icon: FiMail, href: 'mailto:jananikuppuraj@gmail.com', label: 'Email' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-14 px-5 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <a href="#home" className="text-base font-display font-bold tracking-tight">
              <span className="text-primary/80">&lt;</span>
              <span className="text-white">Janani</span>
              <span className="text-accent/80">.dev</span>
              <span className="text-primary/80">/&gt;</span>
            </a>
            <p className="text-gray-600 text-xs mt-2.5 flex items-center gap-1.5 justify-center md:justify-start">
              Crafted with <FiHeart className="text-red-400/70" size={11} /> using React & Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-gray-600 hover:text-primary hover:bg-primary/[0.05] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                aria-label={label}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          <p className="text-gray-700 text-xs">
            &copy; {year} Janani Kuppuraj
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
