import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Database, Smartphone, Rocket, Award, Calendar, MapPin, Code2, Server, Layout, Globe, Cpu } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '4+', label: 'Projects Completed', icon: <Rocket className="w-6 h-6" /> },
    { number: '1+', label: 'Years Experience', icon: <Calendar className="w-6 h-6" /> },
    { number: '3+', label: 'Happy Clients', icon: <Award className="w-6 h-6" /> },
    { number: '15+', label: 'Technologies', icon: <Code className="w-6 h-6" /> },
  ];

  const skills = [
    { name: 'Frontend Development', icon: <Palette className="w-6 h-6" />, level: 90 },
    { name: 'Backend Development', icon: <Database className="w-6 h-6" />, level: 85 },
    { name: 'Mobile Development', icon: <Smartphone className="w-6 h-6" />, level: 80 },
    { name: 'UI/UX Design', icon: <Code className="w-6 h-6" />, level: 75 },
  ];
  // CUSTOMIZE YOUR SKILLS HERE
  const skills2 = [
    { name: "React.js", icon: <img src="/react-logo.png" alt="React" />, color: "text-blue-400" },
    { name: "Node.js", icon: <img src="/node.png" alt="React" />, color: "text-green-500" },
    { name: "MongoDB", icon: <img src="/mongo.png" alt="React" />, color: "text-green-600" },
    { name: "Tailwind CSS", icon: <img src="/tailwind.png" alt="React" />, color: "text-cyan-400" },
    { name: "Express", icon: <img src="/express2.png" alt="React" />, color: "text-gray-400" },
    { name: "Bootstrap", icon: <img src="/bootstrap.png" alt="React" />, color: "text-white" },
    { name: "PHP", icon: <img src="/php.png" alt="Php Image" />, color: "text-white" },
    { name: "HTML", icon: <img src="/html2.png" alt="html image" />, color: "text-white" },
    { name: "CSS", icon: <img src="/css.png" alt="css image" />, color: "text-white" },
    { name: "JavaScript", icon: <img src="/js.png" alt="js logo image" />, color: "text-white" },
    { name: "Redux", icon: <img src="/redux.png" alt="Redux" />, color: "text-white" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut",
        delay: 0.5
      }
    })
  };

  // CSS for marquee animation (smooth right-to-left)
  const marqueeCSS = `
    @keyframes marqueeLR {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .marquee-track {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      white-space: nowrap;
      will-change: transform;
    }
    .marquee-anim {
      animation: marqueeLR 18s linear infinite;
    }
  `;

  return (
    <section id="about" className="min-h-screen relative overflow-hidden py-20">
      {/* Static background similar to Hero (with twinkling stars) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-black via-[#0d1e1e] to-[#1a3a3a] opacity-90" />

      {/* Twinkling star field overlay (non-interactive) */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              opacity: 0.9
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          />
        ))}
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-6">
            <Code className="w-5 h-5 text-[#15bdbd]" />
            <span className="text-white font-semibold text-xl tracking-wider">
              ABOUT ME
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            MERN Stack
            <span className="bg-gradient-to-r from-[#15bdbd] to-purple-600 bg-clip-text text-transparent"> Developer</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            I am a passionate <span className="text-[#15bdbd] font-medium">Full Stack Developer</span> specialized in the MERN stack.
            I transform complex problems into simple, beautiful, and intuitive designs.
            When I'm not coding, I'm exploring new technologies and contributing to open-source projects.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image & Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <motion.div
              variants={itemVariants}
              className="relative group"
            >
              <div className="relative bg-white/6 rounded-3xl p-8 shadow-2xl border border-white/10">
                {/* Placeholder for image - You can replace this with your actual image */}
                <div className="w-full h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="text-white text-center">
                    {/* Main profile image with gentle entrance */}
                    <motion.img
                      src="/myphoto.jpg"
                      alt="Komal Singh"
                      className="w-40 h-60 md:w-48 md:h-68 object-cover rounded-2xl drop-shadow-xl"
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>

                  {/* Accent floating images */}
                  <motion.img
                    src="/look.jpg"
                    alt="accent-1"
                    className="absolute -top-4 -left-4 w-14 h-14 object-cover rounded-full border-2 border-white/20 shadow-lg"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.img
                    src="/look.jpg"
                    alt="accent-2"
                    className="absolute -bottom-4 -right-4 w-14 h-14 object-cover rounded-full border-2 border-white/20 shadow-lg"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Additional accent images */}
                  <motion.img
                    src="/myphoto2.jpeg"
                    alt="accent-3"
                    className="absolute top-3 right-8 w-24 h-24 object-cover rounded-full border-2 border-white/20 shadow-md"
                    animate={{ x: [0, 6, 0], y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  />

                  <motion.img
                    src="/look.jpg"
                    alt="accent-4"
                    className="absolute bottom-8 left-10 w-12 h-12 object-cover rounded-full border-2 border-white/20 shadow-md"
                    animate={{ x: [0, -6, 0], y: [0, 4, 0] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  />



                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Award className="w-4 h-4 text-white" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <Rocket className="w-4 h-4 text-white" />
                </motion.div>
              </div>
            </motion.div>

            {/* Location & Status */}
            <motion.div
              variants={itemVariants}
              className="bg-white/6 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-red-500" />
                  <div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Based in</p>
                    <p className="text-slate-800 dark:text-white font-semibold">India</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-600 dark:text-green-400 text-sm font-medium">Available for work</span>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/6 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg text-center group hover:border-[#15bdbd]/30 transition-all duration-300"
                >
                  <div className="text-blue-600 dark:text-blue-400 mb-2 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Skills & Description */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            {/* Main Description */}
            <motion.div
              variants={itemVariants}
              className="bg-white/6 backdrop-blur-sm rounded-3xl p-8 border border-white/10 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">My Journey</h3>
              <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  I'm a passionate full-stack developer with over 1 years of experience creating
                  digital solutions that make a difference. My journey began with curiosity about
                  how things work, and it has evolved into a love for building products that
                  solve real-world problems.
                </p>
                <p>
                  I specialize in modern web technologies like React, Node.js, MongoDB, React-Native, Tailwind Css and cloud platforms,
                  but what truly drives me is the opportunity to collaborate with amazing people
                  and create something meaningful together.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to
                  open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>
            </motion.div>

            {/* Skills Progress */}
            <motion.div
              variants={itemVariants}
              className="bg-white/6 backdrop-blur-sm rounded-3xl p-8 border border-white/10 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">My Skills Progress</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                          {skill.icon}
                        </div>
                        <span className="font-semibold text-slate-800 dark:text-white">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        custom={skill.level}
                        variants={progressVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transform"></div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              variants={itemVariants}
              className="text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl shadow-blue-500/25 hover:shadow-3xl hover:shadow-purple-500/25 transition-all duration-300 flex items-center gap-3 mx-auto group"
              >
                <Rocket className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                <span>View My Projects</span>
              </motion.button>
            </motion.div>
          </motion.div>




        </div>
        {/* My Skills Tags (Marquee) */}
        <motion.div variants={itemVariants}>
          <h4 className="text-4xl pt-4 text-center font-medium text-white mb-3" id='skills'>My Skills</h4>
          <style>{marqueeCSS}</style>
          <div className="relative overflow-hidden">
            <div className="marquee-track marquee-anim">
              {skills2.concat(skills2).map((skill2, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-2 px-4 py-2  transition-colors"
                >
                  <span className={`${skill2.color} w-24`}>{skill2.icon}</span>
                  <span className="text-sm text-slate-300">{skill2.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;