import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const jobs = [
    {
      company: 'Veroz',
      role: 'Software Developer Intern',
      period: 'Mar 2026 — Present',
      duties: [
        'Build and ship full-stack features across the MERN stack and Flutter, including server-side pagination that reduced catalog load time by 40% and improved scalability for large product datasets.',
        'Integrate RESTful APIs and translate Figma designs into pixel-perfect Flutter and React components, with JWT-based authentication and role-based access control.',
      ],
    },
    {
      company: 'SupplyMela',
      role: 'Freelance Full-Stack Developer',
      period: 'Dec 2025 — Feb 2026',
      duties: [
        'Engineered a production-ready B2B platform on the MERN stack, turning client requirements into 20+ features including vendor profiles and product discovery.',
        'Ran six feedback cycles with the client, refactoring React state management and resolving 15+ UX friction points for an on-time production deployment.',
        'Optimized query logic and data structures to improve backend throughput by about 30%.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 w-full bg-navy-alt relative overflow-hidden">
      {/* Decorative orb */}
      <div className="absolute top-1/2 -left-32 w-64 h-64 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Where I've Worked
        </motion.h2>
        
        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px]"
            style={{ background: 'linear-gradient(to bottom, #f43f5e, #8b5cf6, transparent)' }}
          />
          
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start mb-16 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10">
                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-accent to-accent-secondary shadow-[0_0_20px_rgba(244,63,94,0.5)]" />
              </div>

              {/* Spacer for mobile */}
              <div className="w-full md:w-1/2" />
              
              {/* Card */}
              <div className={`ml-14 md:ml-0 ${
                index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'
              } w-full md:w-1/2`}>
                <div className="glass-card p-8 relative group">
                  {/* Arrow pointing to timeline */}
                  <div className={`hidden md:block absolute top-6 ${
                    index % 2 === 0 ? '-left-2' : '-right-2'
                  } w-4 h-4 rotate-45 bg-navy-light/60 border-l border-b border-white/6 ${
                    index % 2 !== 0 ? 'border-l-0 border-b-0 border-r border-t border-white/6' : ''
                  }`} />
                  
                  {/* Period badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    <span className="font-mono text-[11px] text-accent font-medium">{job.period}</span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-slate-lightest mb-1">
                    {job.role}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-5">@ {job.company}</p>
                  
                  <ul className="space-y-3 list-none p-0">
                    {job.duties.map((duty, i) => (
                      <li key={i} className="flex items-start text-sm text-slate leading-relaxed">
                        <span className="text-accent mr-3 mt-1 text-xs flex-shrink-0">▹</span>
                        {duty}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
