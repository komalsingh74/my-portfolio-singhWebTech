import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  Menu,
  X,
  Terminal
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#hero", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Projects", href: "#projects", icon: Briefcase },
  { name: "Contact", href: "#contact", icon: Mail },
];

const Navbar = () => {
  const [activeTab, setActiveTab] = useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth scroll to section by hash (e.g. "#about").
  const handleNavClick = (e, link) => {
    // If this was triggered by an <a>, prevent default jump
    if (e && e.preventDefault) e.preventDefault();
    const href = link.href || "";
    const id = href.replace(/^#/, "");
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveTab(link.name);
    }
  };

  return (
    <>
      {/* --- Glow Effect behind the navbar --- */}
      <div className="fixed top-3 left-1/2 -translate-x-1/2  h-[50px] bg-blue-500/20 blur-[60px] rounded-full pointer-events-none z-40" />

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="fixed top-4 left-0 right-0 z-50 mx-auto w-[90%] max-w-6xl"
      >
        <div className="relative flex items-center justify-between px-4 py-3 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-black/50">

          {/* Logo / Brand */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 border border-slate-700 group-hover:border-slate-600 transition-colors">
              <Terminal className="w-6 h-6 text-blue-400" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xl font-bold text-slate-200 leading-none">SinghWebTech</span>
            </div>
          </div>

          {/* Desktop Navigation (Center) */}
          <div className="hidden md:flex items-center gap-1 p-1 bg-slate-950/50 rounded-xl border border-slate-800/50">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === link.name ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
              >
                {activeTab === link.name && (
                  <motion.div
                    layoutId="bubble"
                    className="absolute inset-0 bg-slate-800 rounded-lg border border-slate-700 shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {link.name}
                </span>
              </button>
            ))}
          </div>

          {/* Socials / Actions (Right) */}
          <div className="hidden md:flex items-center gap-3 pl-4 border-l border-slate-800">
            <SocialLink href="#" icon={Github} />
            <SocialLink href="#" icon={Linkedin} />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-2 px-4 py-2 text-xs font-bold text-slate-950 bg-white rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
            >
              My Resume
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-lg border border-slate-700/50"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-24 left-4 right-4 z-40 p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800 transition-colors text-slate-300 hover:text-white"
                  onClick={(e) => {
                    handleNavClick(e, link);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                    <link.icon size={18} />
                  </div>
                  <span className="font-medium">{link.name}</span>
                </motion.a>
              ))}
              <div className="h-px bg-slate-800 my-2" />
              <div className="flex justify-between items-center px-2">
                <span className="text-xs text-slate-500 font-mono">Follow me</span>
                <div className="flex gap-2">
                  <SocialLink href="#" icon={Github} />
                  <SocialLink href="#" icon={Linkedin} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Small helper component for social icons
const SocialLink = ({ href, icon: Icon }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, color: "#fff" }}
    className="text-slate-400 transition-colors"
  >
    <Icon size={18} />
  </motion.a>
);

export default Navbar;