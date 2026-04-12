import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Typewriter effect
  const roles = ['Full-Stack Developer', 'Problem Solver', 'App Developer', 'Software Engineer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.slice(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentRole.slice(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center md:items-start pt-28 pb-20 md:pt-32 max-w-6xl mx-auto px-6 relative text-center md:text-left">
      {/* Large gradient orb */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.4), rgba(139,92,246,0.3), transparent)' }}
      />

      {/* Status badge */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex items-center gap-2 mb-10 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400"></span>
        </span>
        <span className="text-sm font-mono text-slate-light">Open to Opportunities</span>
      </motion.div>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-accent font-mono mb-6 text-sm md:text-base tracking-widest uppercase"
      >
        Hi, my name is
      </motion.p>
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7, type: "spring" }}
        className="text-white text-6xl md:text-8xl font-black font-display leading-[1.1] tracking-tighter"
      >
        Varshit<span className="gradient-text">.</span>
      </motion.h1>
      
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, type: "spring" }}
        className="text-3xl md:text-6xl font-black font-display leading-tight mt-4 mb-6"
      >
        <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-lightest to-slate/40">I build the </span>
        <span className="gradient-text">future</span>
        <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-lightest to-slate/40"> of web.</span>
      </motion.h2>

      {/* Typewriter */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="font-mono text-lg md:text-2xl mb-10 text-accent h-10 flex items-center justify-center md:justify-start"
      >
        <span className="text-slate mr-2">&gt;</span>
        <span>{displayText}</span>
        <span className="animate-pulse ml-1 text-accent font-light">|</span>
      </motion.div>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="max-w-xl text-base md:text-lg mb-12 text-slate/90 leading-relaxed mx-auto md:mx-0"
      >
        Computer Science @ IIIT Kota.<br />
        Full-Stack & Mobile Developer. Building products that ship from idea to production.{' '}
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="flex flex-col sm:flex-row items-center gap-6"
      >
        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#projects" 
          className="glow-btn text-center min-w-[200px]"
        >
          View My Work
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#contact" 
          className="btn-outline text-sm px-10 py-4 text-center min-w-[200px]"
        >
          Get In Touch
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
