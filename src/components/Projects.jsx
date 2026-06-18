import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const hasExternalLink = (link) => {
  if (link == null || typeof link !== 'string') return false;
  const t = link.trim();
  return t.length > 0 && t !== '#';
};

const Projects = () => {
  const projects = [
    {
      title: 'Distributed Task Scheduler',
      description:
        'Engineered a fault-tolerant distributed task scheduler using Node.js, TypeScript, and Redis Streams, achieving 200 tasks/sec throughput across 3 clustered worker nodes. Architected a DAG workflow engine with cycle detection for complex task pipelines, self-healing failure recovery, and rate limiting with a Dead Letter Queue (DLQ) via atomic Redis Lua scripts, featuring a React dashboard for real-time monitoring.',
      tech: ['Node.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Redis', 'React', 'Docker'],
      github: 'https://github.com/Varshit05/Distributed-Task-Queue',
      featured: true,
    },
    {
      title: 'SupplyMela',
      description:
        'Built a secure and scalable B2B marketplace featuring Admin, Vendor, and Buyer portals with KYC verification, trust-based vendor onboarding, product discovery, RFQ creation, and end-to-end RFQ tracking workflows. Implemented JWT-based authentication, role-based access control, advanced search/filtering, an analytics dashboard, and real-time profile auditing. Containerized and deployed backend services with custom domain configurations.',
      tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
      link: 'https://www.supplymela.com/',
      github: 'https://github.com/Varshit05/SupplyMela',
    },
    {
      title: 'Skill-Swap',
      description:
        'Developed a mobile application using Flutter enabling real-time skill exchange, designing scalable NoSQL data models in Firebase to support 500+ active users with instant synchronization. Implemented robust Firebase Authentication and advanced Firestore querying for granular profile visibility controls and real-time filtering.',
      tech: ['Flutter', 'Dart', 'Firebase', 'Riverpod'],
      github: 'https://github.com/Varshit05/Swap-Skill',
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const featured = projects.find(p => p.featured);
  const others = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto relative">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Some Things I've Built
      </motion.h2>

      {/* Featured Project */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="relative group rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(244,63,94,0.08), rgba(139,92,246,0.08))',
              border: '1px solid rgba(244,63,94,0.15)',
            }}
          >
            {/* Large number watermark */}
            <div className="absolute top-6 right-8 text-[120px] md:text-[180px] font-black font-display leading-none text-white/[0.02] select-none pointer-events-none">
              01
            </div>

            <div className="p-8 md:p-12 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-accent font-mono text-xs uppercase tracking-widest">Featured Project</span>
                <div className="h-px flex-1 bg-accent/20"></div>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-black font-display text-white mb-4 tracking-tight">
                {featured.title}
              </h3>
              
              <p className="text-slate-light text-lg mb-8 max-w-2xl leading-relaxed">
                {featured.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {featured.tech.map((t) => (
                  <span key={t} className="font-mono text-[11px] uppercase tracking-widest text-accent-cyan bg-accent-cyan/10 px-4 py-1.5 rounded-full border border-accent-cyan/20">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={featured.github} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-light hover:text-white transition-colors text-sm font-mono"
                >
                  <FaGithub className="text-lg" /> Code
                </motion.a>
                {hasExternalLink(featured.link) && (
                  <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={featured.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-light hover:text-accent transition-colors text-sm font-mono"
                  >
                    <FaExternalLinkAlt className="text-sm" /> Live Demo
                  </motion.a>
                )}
              </div>
            </div>

            {/* Animated border glow on hover */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(244,63,94,0.05), rgba(139,92,246,0.05))',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            />
          </div>
        </motion.div>
      )}
      
      {/* Other Projects Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {others.map((project, index) => (
          <motion.div 
            key={index}
            variants={item}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="glass-card p-8 flex flex-col group h-full relative overflow-hidden"
          >
            {/* Number watermark */}
            <div className="absolute top-4 right-6 text-[80px] font-black font-display leading-none text-white/[0.02] select-none pointer-events-none">
              0{index + 2}
            </div>

            {/* Glow orb */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-linear-to-br from-accent/5 to-accent-secondary/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:from-accent/10 group-hover:to-accent-secondary/10 transition-all duration-500"></div>
            
            <div className="flex justify-between items-center mb-8 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-xl">
                📁
              </div>
              <div className="flex gap-3">
                <a href={project.github} className="text-slate hover:text-white transition-all hover:scale-110 inline-flex p-1.5">
                  <FaGithub className="text-lg" />
                </a>
                {hasExternalLink(project.link) && (
                  <a
                    href={project.link.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate hover:text-accent transition-all hover:scale-110 inline-flex p-1.5"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                  </a>
                )}
              </div>
            </div>
            
            <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-accent transition-colors tracking-tight relative z-10">
              {project.title}
            </h3>
            
            <p className="text-slate text-sm mb-8 flex-1 leading-relaxed relative z-10">
              {project.description}
            </p>
            
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0 relative z-10">
              {project.tech.map((t) => (
                <li key={t} className="font-mono text-[10px] uppercase tracking-widest text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded-full border border-accent-cyan/20">
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
