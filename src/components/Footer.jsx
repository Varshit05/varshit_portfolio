import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

const EMAIL = 'khandelwalvarshit4705@gmail.com';
const MAILTO = `mailto:${EMAIL}`;
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleEmailClick = useCallback((e) => {
    e.preventDefault();
    window.open(MAILTO, '_self');

    setTimeout(() => {
      if (!document.hidden) {
        window.open(GMAIL_COMPOSE, '_blank', 'noopener,noreferrer');
        navigator.clipboard.writeText(EMAIL).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        });
      }
    }, 500);
  }, []);

  const socials = [
    { name: 'GitHub', href: 'https://github.com/Varshit05', icon: <FaGithub /> },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/varshit-khandelwal-242213290', icon: <FaLinkedin /> },
    { name: 'Instagram', href: 'https://www.instagram.com/varshitkhandelwal/?hl=en', icon: <FaInstagram /> },
    { name: 'Email', href: MAILTO, icon: <FaEnvelope />, isEmail: true },
  ];

  const socialIconClass =
    'group relative w-12 h-12 flex items-center justify-center text-xl text-slate-light border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm transition-all duration-300 hover:text-accent hover:border-accent/30 hover:bg-accent/5';

  return (
    <footer id="contact" className="w-full bg-navy relative overflow-hidden z-30 isolate">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-accent/8 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-64 h-64 bg-accent-secondary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 py-24 flex flex-col items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-2xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-accent font-mono text-sm mb-6"
          >
            What's Next?
          </motion.span>
          
          <h3 className="text-white text-4xl md:text-6xl font-black font-display mb-6 tracking-tighter leading-tight">
            Let's <span className="gradient-text">Connect</span><span className="text-accent">!</span>
          </h3>
          <p className="text-slate-light text-lg mb-10 leading-relaxed">
            I'm currently looking for new opportunities and my inbox is always open. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <motion.div
            className="relative inline-block rounded-full transition-transform duration-200 hover:scale-[1.05] active:scale-[0.98]"
            style={{ animation: 'pulse-glow 3s ease-in-out infinite' }}
          >
            <a href={MAILTO} onClick={handleEmailClick} className="glow-btn text-lg px-10 py-5 inline-block">
              Send a Message
            </a>
            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -bottom-14 left-1/2 -translate-x-1/2 text-xs font-mono text-accent whitespace-nowrap"
                >
                  Email copied to clipboard!
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <div className="flex gap-4 mb-16 relative z-10">
          {socials.map((social, i) => (
            <motion.a 
              key={social.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              whileHover={{ y: -6, scale: 1.1 }}
              href={social.href}
              {...(social.isEmail
                ? { onClick: handleEmailClick }
                : { target: '_blank', rel: 'noopener noreferrer' }
              )}
              className={socialIconClass}
              aria-label={social.name}
            >
              {social.icon}
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 text-[10px] font-mono text-white bg-navy-light border border-white/10 rounded-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 whitespace-nowrap pointer-events-none">
                {social.name}
              </span>
            </motion.a>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-mono text-xs text-slate/40 relative z-10"
        >
          <p className="mb-2">
            Designed & Built with ❤️ by <span className="text-accent/60">Varshit</span>
          </p>
          <p className="tracking-widest uppercase">
            © 2026 — All Rights Reserved
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
