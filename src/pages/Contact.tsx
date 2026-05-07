import { useState, ChangeEvent, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, GitBranch, Users, ArrowRight } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ritik9896714965@gmail.com',
      href: 'mailto:ritik9896714965@gmail.com',
      color: 'from-purple-400 to-pink-400',
    },
    {
      icon: GitBranch,
      label: 'GitHub',
      value: 'github.com/ritik',
      href: 'https://github.com',
      color: 'from-blue-400 to-purple-400',
    },
    {
      icon: Users,
      label: 'LinkedIn',
      value: 'linkedin.com/in/ritik',
      href: 'https://linkedin.com',
      color: 'from-green-400 to-blue-400',
    },
  ];

  return (
    <div className="pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Let's Connect</span>
          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4 mb-6">
            Ready to <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">Build Something Great?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether it's a question, project opportunity, or just to say hi, reach out! I'm always interested in connecting with fellow developers and exploring exciting opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Cards */}
          {contactMethods.map((method, idx) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={idx}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full cursor-pointer">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`p-4 rounded-lg bg-gradient-to-r ${method.color} bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm uppercase tracking-wider">{method.label}</p>
                      <p className="text-white font-semibold mt-1 group-hover:text-purple-300 transition-colors">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.a>
            );
          })}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-8">Send Me a Message</h3>
            
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="inline-block p-4 rounded-lg bg-green-500/20 border border-green-400/30 mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg">Message sent successfully!</p>
                <p className="text-gray-400 mt-2">I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-3">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all resize-none"
                    placeholder="Tell me about your project, opportunity, or just say hi!"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full">
                    Send Message <ArrowRight className="w-5 h-5 ml-2" style={{ display: 'inline' }} />
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-6">
            Looking to collaborate? Let's work together on something amazing.
          </p>
          <Button variant="outline" size="lg">
            View My Work <ArrowRight className="w-5 h-5 ml-2" style={{ display: 'inline' }} />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;