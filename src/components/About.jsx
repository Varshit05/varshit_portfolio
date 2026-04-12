import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import profilePhoto from '../assets/WhatsApp Image 2026-03-25 at 2.08.27 AM.jpeg';

const AnimatedCounter = ({ target, label, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-black font-display gradient-text">
        {count}{suffix}
      </div>
      <div className="text-xs font-mono text-slate mt-2 uppercase tracking-widest">{label}</div>
    </div>
  );
};

const About = () => {
  const highlights = [
    { text: 'web development', color: 'text-accent' },
    { text: 'MERN stack', color: 'text-accent' },
  ];

  return (
    <section id="about" className="py-24 w-full bg-navy-alt relative overflow-hidden">
      {/* Decorative corner orb */}
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-accent-secondary/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          About Me
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 space-y-5"
          >
            <p className="text-lg text-slate leading-relaxed">
              I am a Full-Stack Developer currently pursuing my B.Tech at IIIT Kota. 
              My journey in tech is driven by a passion for building software that is both functional and highly optimized.
            </p>
            <p className="text-lg text-slate leading-relaxed">
             Currently, I am a Software Developer Intern at Veroz, where I ship features across the MERN stack and Flutter.
              Whether I am architecting a B2B marketplace like Supplymela or developing a real-time skill exchange app like Skill-Swap,
              I focus on performance, having successfully reduced load times and enhanced backend throughput in my previous roles.
            </p>
            <p className="text-lg text-slate leading-relaxed">
              Beyond development, I am a dedicated problem solver with over 700+ DSA problems solved 
              and a 3-star rating on CodeChef.
            </p>
            
            {/* Stat counters */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5"
            >
              <AnimatedCounter target={10} label="Projects" suffix="+" />
              <AnimatedCounter target={8} label="Technologies" suffix="+" />
              <AnimatedCounter target={2} label="Years Coding" suffix="+" />
            </motion.div>
          </motion.div>
          
          {/* Avatar area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 flex justify-center"
          >
            <div className="relative group">
              {/* Glowing ring */}
              <div className="absolute -inset-4 rounded-2xl opacity-40 group-hover:opacity-70 transition-all duration-500 blur-xl"
                style={{ background: 'linear-gradient(135deg, #f43f5e, #8b5cf6, #06b6d4)' }}
              />
              
              {/* Hexagonal mask / Avatar */}
              <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-accent/30 transition-all duration-500">
                <img
                  src={profilePhoto}
                  alt="Varshit Khandelwal"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  width={256}
                  height={256}
                  decoding="async"
                />
                {/* Overlay grid pattern */}
                <div className="absolute inset-0 opacity-10" 
                  style={{ 
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px),
                                      repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)` 
                  }}
                />
              </div>

              {/* Corner decorations */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-accent rounded-tl-lg"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-accent-secondary rounded-br-lg"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
