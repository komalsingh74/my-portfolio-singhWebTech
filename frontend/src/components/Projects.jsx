import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, FolderGit2 } from "lucide-react";

const Projects = () => {
    // ANIMATION VARIANTS
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const cardVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    // MOCK DATA - REPLACE WITH YOUR REAL PROJECTS
    const projects = [
        {
            id: 1,
            title: "E-Commerce Dashboard",
            description: "A full-stack admin dashboard for managing products, orders, and customers. Features real-time analytics and dark mode.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
            tech: ["React", "Node.js", "MongoDB", "Tailwind"],
            githubLink: "https://github.com",
            liveLink: "https://google.com",
        },
        {
            id: 2,
            title: "Real-time Chat App",
            description: "Seamless instant messaging application using Socket.io. Supports private messaging, typing indicators, and online status.",
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
            tech: ["Socket.io", "Express", "React", "Redux"],
            githubLink: "https://github.com",
            liveLink: "https://google.com",
        },
        {
            id: 3,
            title: "AI Image Generator",
            description: "A MERN stack wrapper around OpenAI's DALL-E API. Users can generate, share, and download unique AI-generated artwork.",
            image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?q=80&w=800&auto=format&fit=crop",
            tech: ["MERN", "OpenAI API", "Cloudinary", "Framer"],
            githubLink: "https://github.com",
            liveLink: "https://google.com",
        },
    ];

    return (
        <section className="py-20 relative overflow-hidden text-white" id="projects">
            {/* Background gradient similar to About section */}
            <div className="absolute inset-0 z-0 bg-gradient-to-tr from-black via-[#0d1e1e] to-[#1a3a3a] opacity-90" />

            {/* Twinkling star field overlay (non-interactive) */}
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            >
                {[...Array(30)].map((_, i) => (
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

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <FolderGit2 className="text-blue-500" size={24} />
                        <span className="text-blue-500 font-medium uppercase tracking-wider text-sm">Portfolio</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
                        Featured Projects
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        Here are some of the projects I've built to demonstrate my expertise in full-stack development and solving complex problems.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={cardVariants}
                            className="group bg-slate-900 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden flex flex-col"
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden h-56 w-full">
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60 z-10" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                                    {project.description}
                                </p>

                                {/* Tech Stack Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                                    <a
                                        href={project.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-medium group/link"
                                    >
                                        <Github size={18} />
                                        <span>Code</span>
                                    </a>
                                    <a
                                        href={project.liveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium ml-auto"
                                    >
                                        <span>Live Demo</span>
                                        <ExternalLink size={16} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <a href="https://github.com" target="_blank" className="inline-flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-full border border-slate-700 hover:bg-slate-800 hover:border-blue-500 transition-all group">
                        View All Projects on GitHub
                        <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Projects;