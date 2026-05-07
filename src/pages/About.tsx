import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const skillCategories = [
    {
      name: 'Backend',
      skills: ['Node.js', 'Express.js', 'Django', 'Python', 'Java', 'REST APIs'],
    },
    {
      name: 'Frontend',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'Framer Motion'],
    },
    {
      name: 'Databases',
      skills: ['MongoDB', 'MySQL', 'SQL', 'Database Design'],
    },
    {
      name: 'Tools & Platforms',
      skills: ['Git', 'Postman', 'Cloudinary', 'AWS', 'Linux'],
    },
  ];

  return (
    <div className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="space-y-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Problem Solver Mindset */}
          <motion.div variants={itemVariants}>
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Philosophy</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-8">
              Think Like a <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">Systems Engineer</span>
            </h2>
            <Card>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-purple-400 font-semibold mb-3">🎯 Problem First</p>
                  <p className="text-gray-300">Before writing code, understand the problem deeply. What are the constraints? What scales? What fails?</p>
                </div>
                <div>
                  <p className="text-pink-400 font-semibold mb-3">⚡ Performance Obsessed</p>
                  <p className="text-gray-300">Every millisecond counts. APIs sub-200ms, databases optimized, caching strategies implemented.</p>
                </div>
                <div>
                  <p className="text-blue-400 font-semibold mb-3">🔒 Security-First</p>
                  <p className="text-gray-300">JWT auth, SQL injection prevention, input validation, HTTPS, rate limiting—built-in from day one.</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Experience */}
          <motion.div variants={itemVariants}>
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Journey</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-12">Experience</h2>
            <Card className="border-l-4 border-purple-500">
              <div>
                <p className="text-2xl font-bold text-white mb-2">
                  Trainee – Python Full Stack Developer (GenAI)
                </p>
                <p className="text-purple-300 font-semibold mb-4">
                  Bebo Technologies Education Services
                </p>
                <ul className="space-y-2 text-gray-300">
                  <li>✓ Built Django applications with complex ORM queries and optimization</li>
                  <li>✓ Implemented REST APIs from scratch with proper error handling</li>
                  <li>✓ Integrated Generative AI tools in production environments</li>
                  <li>✓ Optimized database queries achieving 50% faster response times</li>
                </ul>
              </div>
            </Card>
          </motion.div>

          {/* Stats / Proof */}
          <motion.div variants={itemVariants}>
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Proof</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-12">By The Numbers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { number: '500+', label: 'DSA Problems Solved' },
                { number: '2+', label: 'Production Projects' },
                { number: '99.5%', label: 'API Uptime' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center hover:border-purple-400 transition-all duration-300"
                >
                  <p className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                    {stat.number}
                  </p>
                  <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div variants={itemVariants}>
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Arsenal</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-12">Technical Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skillCategories.map((category, idx) => (
                <motion.div key={idx} whileHover={{ y: -5 }}>
                  <Card className="h-full">
                    <h3 className="text-xl font-bold text-white mb-6">{category.name}</h3>
                    <div className="flex flex-wrap gap-3">
                      {category.skills.map((skill, i) => (
                        <Badge key={i} text={skill} variant="primary" />
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div variants={itemVariants}>
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Education</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-12">Academic Background</h2>
            <Card className="border-l-4 border-blue-500">
              <div>
                <p className="text-2xl font-bold text-white mb-2">
                  B.E. Computer Science Engineering
                </p>
                
                <p className="text-blue-300 font-semibold mb-4">
                  Chitkara University, Punjab
                </p>
                 <p className="text-blue-300 font-semibold mb-4">
                  CGPA 8.5
                </p>
                <div className="grid grid-cols-1 gap-6 text-gray-300">
                  <div>
                    <p className="text-sm text-gray-400">Duration</p>
                    <p className="text-lg font-semibold text-white">2022 – 2026</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;