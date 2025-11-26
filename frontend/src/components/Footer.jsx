import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const socialLinks = [
    { name: 'GitHub', icon: '⚡', url: 'https://github.com', color: 'from-purple-500 to-pink-500' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com', color: 'from-blue-500 to-cyan-500' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com', color: 'from-sky-500 to-blue-500' },
    { name: 'Dribbble', icon: '🎨', url: 'https://dribbble.com', color: 'from-pink-500 to-red-500' },
    { name: 'Instagram', icon: '📸', url: 'https://instagram.com', color: 'from-orange-500 to-pink-500' },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleEmailCopy = () => {
    navigator.clipboard.writeText('hello@portfolio.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const FloatingOrb = ({ delay = 0 }) => (
    <motion.div
      className="absolute w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-500/20 blur-sm"
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );

  const SocialIcon = ({ social, index }) => (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative p-4 rounded-2xl bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 group overflow-hidden`}
      whileHover={{
        scale: 1.1,
        y: -5,
      }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setHoveredSocial(social.name)}
      onHoverEnd={() => setHoveredSocial(null)}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 + 0.5 }}
    >
      {/* Animated gradient background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-100 rounded-2xl`}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform opacity-0 group-hover:opacity-100"
        whileHover={{ x: ["0%", "200%"] }}
        transition={{ duration: 0.8 }}
      />

      <span className="relative z-10 text-2xl">{social.icon}</span>

      {/* Tooltip */}
      <AnimatePresence>
        {hoveredSocial === social.name && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900/95 backdrop-blur-lg px-3 py-2 rounded-lg border border-slate-700/50 whitespace-nowrap"
          >
            <span className="text-sm font-semibold text-white">{social.name}</span>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 border-r border-b border-slate-700/50" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.a>
  );

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-t border-slate-700/50 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Orbs */}
        <FloatingOrb delay={0} style={{ top: '20%', left: '10%' }} />
        <FloatingOrb delay={1} style={{ top: '60%', left: '85%' }} />
        <FloatingOrb delay={2} style={{ top: '80%', left: '15%' }} />
        <FloatingOrb delay={3} style={{ top: '30%', left: '90%' }} />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 my-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-4xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-6"
            >
              <span className="flex items-center space-x-2">
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  ◈
                </motion.span>
                <span>PORTFOLIO</span>
              </span>
            </motion.div>

            <motion.p
              className="text-slate-400 text-lg leading-relaxed mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Crafting digital experiences that inspire and innovate.
              Let's build something extraordinary together.
            </motion.p>

            {/* Email with Copy Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative group"
            >
              <motion.button
                onClick={handleEmailCopy}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-800/50 backdrop-blur-lg border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 group"
              >
                <div className="text-cyan-400 text-lg">📧</div>
                <span className="text-slate-300 font-semibold">singhwebtech@portfolio.com</span>
                <motion.div
                  className="opacity-0 group-hover:opacity-100 text-slate-400"
                  whileHover={{ scale: 1.1 }}
                >
                  {emailCopied ? '✅' : '📋'}
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {emailCopied && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900/95 backdrop-blur-lg px-3 py-2 rounded-lg border border-slate-700/50"
                  >
                    <span className="text-sm font-semibold text-green-400">Email copied!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <span className="text-cyan-400">⟠</span>
              <span>Quick Links</span>
            </h3>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="block group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  whileHover={{ x: 10 }}
                >
                  <span className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-2">
                    <motion.span
                      className="opacity-0 group-hover:opacity-100 text-cyan-400"
                      whileHover={{ scale: 1.2 }}
                    >
                      →
                    </motion.span>
                    <span>{link.name}</span>
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <span className="text-cyan-400">🌐</span>
              <span>Let's Connect</span>
            </h3>
            <p className="text-slate-400 mb-8 text-lg">
              Follow my journey and let's create amazing things together.
              Always open to new opportunities and collaborations.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {socialLinks.map((social, index) => (
                <SocialIcon key={social.name} social={social} index={index} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="border-t border-slate-700/50 pt-4"
        >
          <div className="flex flex-col lg:flex-row justify-center items-center lg:space-y-0">
            {/* Copyright */}
            <motion.div
              className="text-slate-500 text-center"
              whileHover={{ scale: 1.02 }}
            >
              <span className="flex items-center justify-center w-full space-x-2">
                <div className='text-center'>©All rights reserved by SinghWebTech.</div>
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Back to Top Button */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-2xl shadow-blue-500/25 backdrop-blur-lg border border-cyan-400/30 z-50"
          whileHover={{
            scale: 1.1,
            y: -5,
          }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl"
          >
            ↑
          </motion.div>
        </motion.button>
      </div>

      {/* Animated Wave Divider */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ originX: 0 }}
      />
    </motion.footer>
  );
};

export default Footer;