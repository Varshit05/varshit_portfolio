import React from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaAws,
} from 'react-icons/fa';
import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiPostman,
  SiFlutter,
  SiDart,
  SiCplusplus,
  SiFastapi,
  SiPostgresql,
  SiDocker,
  SiGithubactions,
  SiLinux,
  SiFirebase,
  SiTypescript,
  SiRedis
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: '💻',
      barClass: 'from-accent-cyan to-accent',
      skills: [
        { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
        { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
        { name: 'TypeScript', icon: <SiTypescript />, color: '#2D79C3' },
        { name: 'Java', icon: <FaJava />, color: '#007396' },
        { name: 'Python', icon: <FaPython />, color: '#3776AB' },
        { name: 'Dart', icon: <SiDart />, color: '#0175C2' },
      ],
    },
    {
      title: 'Frameworks',
      icon: '⚡',
      barClass: 'from-accent to-accent-secondary',
      skills: [
        { name: 'Flutter', icon: <SiFlutter />, color: '#02569B' },
        { name: 'React', icon: <FaReact />, color: '#61DAFB' },
        { name: 'Node.js', icon: <FaNodeJs />, color: '#68A063' },
        { name: 'Express.js', icon: <SiExpress />, color: '#94a3b8' },
        { name: 'FastAPI', icon: <SiFastapi />, color: '#009688' },
      ],
    },
    {
      title: 'Databases',
      icon: '🗄️',
      barClass: 'from-accent-secondary to-accent-cyan',
      skills: [
        { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4479A1' },
        { name: 'Redis', icon: <SiRedis />, color: '#47A248' },
        { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
        { name: 'Firestore', icon: <SiFirebase />, color: '#FFCA28' },
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: '☁️',
      barClass: 'from-accent-amber to-accent',
      skills: [
        { name: 'AWS (S3, EC2)', icon: <FaAws />, color: '#FF9900' },
        { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
        { name: 'CI/CD (GitHub Actions)', icon: <SiGithubactions />, color: '#2088FF' },
      ],
    },
    {
      title: 'Technical tools',
      icon: '🔧',
      barClass: 'from-accent-cyan to-accent-secondary',
      skills: [
        { name: 'Linux', icon: <SiLinux />, color: '#FCC624' },
        { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
        { name: 'GitHub', icon: <FaGithub />, color: '#e2e8f0' },
        { name: 'Postman', icon: <SiPostman />, color: '#FF6C37' },
        { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
      ],
    },
    {
      title: 'Coursework',
      icon: '📚',
      barClass: 'from-accent-secondary to-accent-amber',
      skills: [
        { name: 'DSA', icon: null, color: '#f43f5e' },
        { name: 'Object Oriented Design', icon: null, color: '#8b5cf6' },
        { name: 'Operating Systems', icon: null, color: '#06b6d4' },
        { name: 'DBMS', icon: null, color: '#47A248' },
        { name: 'Computer Networks', icon: null, color: '#FF9900' },
        { name: 'System Design', icon: null, color: '#e2e8f0' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section id="skills" className="py-24 max-w-7xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="section-title"
      >
        Technical Skills
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
      >
        {skillCategories.map((category) => (
          <motion.article
            key={category.title}
            variants={cardVariants}
            className="glass-card p-7 sm:p-8 relative overflow-hidden group flex flex-col min-h-[200px]"
          >
            <div
              className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${category.barClass} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
              aria-hidden
            />

            <header className="mb-6 pb-5 border-b border-white/6">
              <div className="flex items-center gap-3">
                <span className="text-2xl shrink-0" aria-hidden>{category.icon}</span>
                <h3 className="text-white font-black font-display text-lg sm:text-xl tracking-tight leading-tight">
                  {category.title}
                </h3>
              </div>
            </header>

            <ul className="space-y-3 flex-1 list-none p-0 m-0">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-3 cursor-default group/skill transition-transform duration-200 hover:translate-x-1"
                >
                  {skill.icon ? (
                    <span
                      style={{ color: skill.color }}
                      className="text-lg transition-all duration-300 group-hover/skill:scale-125 group-hover/skill:drop-shadow-[0_0_8px_currentColor]"
                    >
                      {skill.icon}
                    </span>
                  ) : (
                    <span
                      className="w-2 h-2 rounded-full shrink-0 transition-all duration-300 group-hover/skill:scale-150 group-hover/skill:shadow-[0_0_10px]"
                      style={{ background: skill.color, '--tw-shadow-color': skill.color }}
                    />
                  )}
                  <span className="text-[13px] font-medium text-slate-light group-hover/skill:text-slate-lightest transition-colors duration-300">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
