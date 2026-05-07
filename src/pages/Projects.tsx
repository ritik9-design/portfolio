import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, GitBranch } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

interface Project {
  title: string;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  github?: string;
  liveDemo?: string;
  category: string;
}

function Projects() {
  const projectRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const projects: Project[] = [
    {
      title: 'Connectify – Social Networking Platform',
      problem: 'Needed a scalable platform for real-time interactions with proper authentication and media management.',
      solution: 'Built full-stack app with React frontend, Node.js/Express backend, JWT authentication, and Cloudinary integration for media.',
      impact: 'Supports 100+ concurrent users, 99.5% uptime, optimized API response time to <200ms with Redux Toolkit caching.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary', 'Redux'],
      category: 'Backend',
      github: 'https://github.com',
      liveDemo: 'https://connectify.demo',
    },
    {
      title: '4anime – Django CRUD Application',
      problem: 'Building a content management system with complex data relationships and validation requirements.',
      solution: 'Implemented Django ORM with custom models, form validation, and server-side rendering for optimal SEO.',
      impact: 'Reduced page load time by 40%, improved data consistency with transaction handling, deployed on production.',
      tech: ['Django', 'Python', 'SQLite', 'HTML/CSS', 'Bootstrap'],
      category: 'Full Stack',
      github: 'https://github.com',
      liveDemo: 'https://4anime.demo',
    },
  ];

  return (
    <div className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Featured Work</span>
          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
            Projects That <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">Matter</span>
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
            Each project demonstrates problem-solving, technical depth, and real-world impact.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              ref={(el) => {
                if (el) projectRefs.current[idx] = el;
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Main Content */}
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                        <Badge text={project.category} variant="secondary" />
                      </div>
                      <p className="text-gray-400 text-sm">{project.tech.join(' • ')}</p>
                    </div>

                    {/* Problem → Solution → Impact */}
                    <div className="space-y-4">
                      <div>
                        <p className="text-purple-400 font-semibold text-sm uppercase tracking-wider mb-2">Problem</p>
                        <p className="text-gray-300">{project.problem}</p>
                      </div>
                      <div>
                        <p className="text-pink-400 font-semibold text-sm uppercase tracking-wider mb-2">Solution</p>
                        <p className="text-gray-300">{project.solution}</p>
                      </div>
                      <div>
                        <p className="text-green-400 font-semibold text-sm uppercase tracking-wider mb-2">Impact</p>
                        <p className="text-gray-300">{project.impact}</p>
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-4">
                      {project.tech.map((tech, i) => (
                        <Badge key={i} text={tech} variant="primary" />
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-col justify-center gap-4 md:border-l border-white/10 md:pl-8">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/10 border border-white/20 hover:border-purple-400 hover:bg-purple-500/20 text-white transition-all duration-300 text-center justify-center"
                      >
                        <GitBranch className="w-5 h-5" />
                        <span>View Code</span>
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-center justify-center"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;