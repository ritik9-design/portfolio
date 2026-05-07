import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, Users, Mail } from 'lucide-react';
import { Button } from '../components/Button';

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Profile Image */}
          <motion.div variants={itemVariants} className="flex justify-center mb-12">
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-50"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <img
                src="/image-1778149302889.png"
                alt="Ritik Sharma"
                className="relative w-40 h-40 rounded-full border-4 border-purple-400 object-cover shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Headline - Value Proposition */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Building{' '}
              <span className="text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text">
                Scalable Systems
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Full-stack engineer focused on performance, security, and elegant backend architecture. 500+ DSA problems solved. Real-world impact at scale.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex justify-center gap-4 flex-wrap">
            <Button size="lg">
              View Projects <ArrowRight className="w-5 h-5 ml-2" style={{ display: 'inline' }} />
            </Button>
            <Button variant="secondary" size="lg">
              Contact Me
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 max-w-md mx-auto mt-16">
            {[
              { number: '500+', label: 'DSA Problems' },
              { number: '2+', label: 'Projects' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                  {stat.number}
                </p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex justify-center gap-6 mt-12">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-white/10 border border-white/20 hover:border-purple-400 hover:bg-purple-500/20 transition-all duration-300"
            >
              <GitBranch className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg bg-white/10 border border-white/20 hover:border-purple-400 hover:bg-purple-500/20 transition-all duration-300"
            >
              <Users className="w-6 h-6 text-white" />
            </a>
            <a
              href="mailto:ritik9896714965@gmail.com"
              className="p-3 rounded-lg bg-white/10 border border-white/20 hover:border-purple-400 hover:bg-purple-500/20 transition-all duration-300"
            >
              <Mail className="w-6 h-6 text-white" />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-gray-400">Scroll to explore</p>
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;