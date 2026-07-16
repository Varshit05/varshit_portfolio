import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaAws,
  FaChevronLeft,
  FaChevronRight,
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaCloud,
  FaTools,
  FaBookOpen,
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
  const [activeIndex, setActiveIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const skillCategories = [
    {
      title: 'Languages',
      icon: <FaCode className="text-blue-400" />,
      gradientColors: ['rgba(59, 130, 246, 0.15)', 'rgba(139, 92, 246, 0.15)'], // Blue, Purple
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
      icon: <FaLaptopCode className="text-cyan-400" />,
      gradientColors: ['rgba(6, 182, 212, 0.15)', 'rgba(139, 92, 246, 0.15)'], // Cyan, Violet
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
      icon: <FaDatabase className="text-emerald-400" />,
      gradientColors: ['rgba(16, 185, 129, 0.15)', 'rgba(59, 130, 246, 0.15)'], // Emerald, Blue
      skills: [
        { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4479A1' },
        { name: 'Redis', icon: <SiRedis />, color: '#F97316' },
        { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
        { name: 'Firestore', icon: <SiFirebase />, color: '#FFCA28' },
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: <FaCloud className="text-amber-400" />,
      gradientColors: ['rgba(245, 158, 11, 0.15)', 'rgba(239, 68, 68, 0.15)'], // Amber, Red
      skills: [
        { name: 'AWS (S3, EC2)', icon: <FaAws />, color: '#FF9900' },
        { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
        { name: 'CI/CD (GitHub Actions)', icon: <SiGithubactions />, color: '#2088FF' },
      ],
    },
    {
      title: 'Technical tools',
      icon: <FaTools className="text-rose-400" />,
      gradientColors: ['rgba(244, 63, 94, 0.15)', 'rgba(139, 92, 246, 0.15)'], // Rose, Violet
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
      icon: <FaBookOpen className="text-purple-400" />,
      gradientColors: ['rgba(139, 92, 246, 0.15)', 'rgba(245, 158, 11, 0.15)'], // Violet, Amber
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

  const total = skillCategories.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Auto play
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const leftIndex = (activeIndex - 1 + total) % total;
  const rightIndex = (activeIndex + 1) % total;

  return (
    <section id="skills" className="py-24 max-w-7xl mx-auto relative z-10 px-4">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="section-title"
      >
        Technical Skills
      </motion.h2>

      {/* Carousel Wrapper */}
      <div
        className="relative w-full flex flex-col items-center mt-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        {/* Desktop Carousel View */}
        <div className="hidden md:flex relative w-full h-[470px] items-center justify-center perspective-1000 overflow-visible">

          {/* Left Connectors
          <div className="absolute left-[calc(50%-270px)] top-[50%] -translate-y-1/2 flex items-center gap-1.5 opacity-25 z-0 pointer-events-none transform scale-x-[-1]">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="w-[1.5px] bg-[#bebfae] rounded-full"
                style={{ height: `${20 + i * 5}px` }}
              />
            ))}
          </div> */}

          {/* Right Connectors */}
          {/* <div className="absolute right-[calc(50%-270px)] top-[50%] -translate-y-1/2 flex items-center gap-1.5 opacity-25 z-0 pointer-events-none">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="w-[1.5px] bg-[#bebfae] rounded-full"
                style={{ height: `${65 - i * 5}px` }}
              />
            ))}
          </div> */}

          {/* Navigation Buttons */}
          <div className="absolute left-[calc(50%-200px)] z-30">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full bg-[#1a1a18]/90 hover:bg-cta hover:text-white border border-white/10 hover:border-cta flex items-center justify-center text-slate-lightest cursor-pointer shadow-xl hover:shadow-cta/30 hover:scale-110 active:scale-95 transition-all duration-300 pointer-events-auto"
              aria-label="Previous skill category"
            >
              <FaChevronLeft className="text-xs" />
            </button>
          </div>

          <div className="absolute right-[calc(50%-200px)] z-30">
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-[#1a1a18]/90 hover:bg-cta hover:text-white border border-white/10 hover:border-cta flex items-center justify-center text-slate-lightest cursor-pointer shadow-xl hover:shadow-cta/30 hover:scale-110 active:scale-95 transition-all duration-300 pointer-events-auto"
              aria-label="Next skill category"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>

          {/* Render Cards */}
          {skillCategories.map((category, index) => {
            let position = 'hidden';
            if (index === activeIndex) position = 'center';
            else if (index === leftIndex) position = 'left';
            else if (index === rightIndex) position = 'right';

            const isActive = index === activeIndex;

            // Variants for 3D card layout
            const cardVariants = {
              center: {
                x: 0,
                rotateY: 0,
                rotateZ: 0,
                scale: 1,
                zIndex: 10,
                opacity: 1,
                filter: 'blur(0px)',
              },
              left: {
                x: -300,
                rotateY: 25,
                rotateZ: -8,
                scale: 0.82,
                zIndex: 5,
                opacity: 0.35,
                filter: 'blur(1.5px)',
              },
              right: {
                x: 300,
                rotateY: -25,
                rotateZ: 8,
                scale: 0.82,
                zIndex: 5,
                opacity: 0.35,
                filter: 'blur(1.5px)',
              },
              hidden: {
                x: 0,
                rotateY: 0,
                rotateZ: 0,
                scale: 0.7,
                zIndex: 1,
                opacity: 0,
                filter: 'blur(6px)',
              }
            };

            return (
              <motion.div
                key={category.title}
                initial={cardVariants.hidden}
                animate={cardVariants[position]}
                transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
                className={`absolute w-[310px] h-[420px] rounded-[24px] pointer-events-none`}
              >
                <div
                  onClick={() => {
                    if (!isActive) setActiveIndex(index);
                  }}
                  className={`w-full h-full glass-card p-8 rounded-[24px] relative overflow-hidden flex flex-col border transition-all duration-500 cursor-pointer select-none pointer-events-auto ${isActive
                    ? 'skills-card-glow-active border-white/20'
                    : 'skills-card-glow border-white/5 opacity-80 hover:opacity-100'
                    }`}
                >
                  {/* Aurora background glow and noise */}
                  <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none z-0">
                    <div
                      className="aurora-spot -top-12 -left-12"
                      style={{ backgroundColor: category.gradientColors[0] }}
                    />
                    <div
                      className="aurora-spot -bottom-12 -right-12"
                      style={{ backgroundColor: category.gradientColors[1] }}
                    />
                    <div className="grain-overlay" />
                  </div>

                  {/* Card Content Wrapper */}
                  <div className={`relative z-10 flex-1 flex flex-col justify-between h-full ${isActive ? 'pointer-events-auto' : 'pointer-events-none'}`}>
                    <div>
                      <header className="mb-6 pb-5 border-b border-white/6 flex items-center gap-3">
                        <span className="text-2xl shrink-0" aria-hidden>{category.icon}</span>
                        <h3 className="text-white font-black font-display text-xl tracking-tight leading-tight">
                          {category.title}
                        </h3>
                      </header>

                      <ul className="space-y-3.5 list-none p-0 m-0">
                        {category.skills.map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-center gap-3.5 cursor-default group/skill transition-transform duration-250 hover:translate-x-1"
                          >
                            {skill.icon ? (
                              <span
                                style={{ color: skill.color }}
                                className="text-xl transition-all duration-300 group-hover/skill:scale-125 group-hover/skill:drop-shadow-[0_0_8px_currentColor]"
                              >
                                {skill.icon}
                              </span>
                            ) : (
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0 transition-all duration-300 group-hover/skill:scale-150 group-hover/skill:shadow-[0_0_10px]"
                                style={{ background: skill.color, '--tw-shadow-color': skill.color }}
                              />
                            )}
                            <span className="text-[14px] font-medium text-slate-light group-hover/skill:text-slate-lightest transition-colors duration-300">
                              {skill.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile View */}
        <div className="flex md:hidden flex-col items-center w-full max-w-sm px-2">
          {/* Render Active Card */}
          <div className="w-full relative h-[420px] flex items-center justify-center">
            {skillCategories.map((category, index) => {
              if (index !== activeIndex) return null;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full glass-card p-8 rounded-[24px] relative overflow-hidden flex flex-col border border-white/20 skills-card-glow-active"
                >
                  <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none z-0">
                    <div
                      className="aurora-spot -top-12 -left-12"
                      style={{ backgroundColor: category.gradientColors[0] }}
                    />
                    <div
                      className="aurora-spot -bottom-12 -right-12"
                      style={{ backgroundColor: category.gradientColors[1] }}
                    />
                    <div className="grain-overlay" />
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col justify-between h-full">
                    <div>
                      <header className="mb-6 pb-5 border-b border-white/6 flex items-center gap-3">
                        <span className="text-2xl shrink-0" aria-hidden>{category.icon}</span>
                        <h3 className="text-white font-black font-display text-xl tracking-tight leading-tight">
                          {category.title}
                        </h3>
                      </header>

                      <ul className="space-y-4 list-none p-0 m-0">
                        {category.skills.map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-center gap-3.5"
                          >
                            {skill.icon ? (
                              <span style={{ color: skill.color }} className="text-xl">
                                {skill.icon}
                              </span>
                            ) : (
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ background: skill.color }}
                              />
                            )}
                            <span className="text-[14px] font-medium text-slate-lightest">
                              {skill.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Controls for Mobile */}
          <div className="flex items-center gap-6 mt-6">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-[#1a1a18]/90 hover:bg-cta hover:text-white border border-white/10 flex items-center justify-center text-slate-lightest cursor-pointer shadow-lg active:scale-95 transition-all duration-200"
              aria-label="Previous category"
            >
              <FaChevronLeft className="text-sm" />
            </button>
            <span className="text-sm font-mono text-slate-light tracking-widest">
              {activeIndex + 1} / {total}
            </span>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-[#1a1a18]/90 hover:bg-cta hover:text-white border border-white/10 flex items-center justify-center text-slate-lightest cursor-pointer shadow-lg active:scale-95 transition-all duration-200"
              aria-label="Next category"
            >
              <FaChevronRight className="text-sm" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
