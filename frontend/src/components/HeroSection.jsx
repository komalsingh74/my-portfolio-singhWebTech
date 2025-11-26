import React from 'react';
import { motion } from 'framer-motion';
import { X, Linkedin, Instagram, Github, Play } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

const HeroSection = () => {
    // Framer Motion variants for entrance animations
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section id='hero' className="min-h-screen bg-black text-white relative overflow-hidden flex items-center pt-20 px-6">
            {/* Background with Stars and Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-[#0d1e1e] to-[#1a3a3a] opacity-90 z-0"></div>
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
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
                        }}
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </motion.div>

            <div className="container mx-auto px-4 md:px-10 z-10 flex flex-col md:flex-row items-center">
                {/* Left Content */}
                <motion.div
                    className="md:w-1/2 mb-10 md:mb-0"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p variants={itemVariants} className="text-[#15bdbd] font-medium text-xl mb-4">
                        <TypeAnimation
                            sequence={[
                                'Software Developer',
                                1000,
                                'MERN stack developer',
                                1000,
                                'React-Native Mobile App Developer',
                                1000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </motion.p>
                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-4">
                        <span className="text-[#15bdbd]">Hello, I'm</span> <br />
                        Komal Singh
                    </motion.h1>
                    <motion.p variants={itemVariants} className="text-gray-400 max-w-md mb-8 leading-relaxed">
                        I bridge the gap between complex backend logic and stunning frontend design—crafting fluid, intuitive web experiences using React, Node, and MongoDB.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex space-x-4 mb-12">
                        <a href="#" className="bg-[#15bdbd] hover:bg-[#109c9c] text-white font-medium py-3 px-6 rounded-full transition-colors flex items-center">
                            View My Work
                        </a>
                        <a
                            href="/Komal_Singh_Resume.pdf" // Make sure this matches your file name in the /public folder
                            download="Komal_Singh_Resume.pdf" // This prompts the user to download the file
                            target="_blank" // Opens in a new tab as a fallback
                            rel="noopener noreferrer" // Security best practice for new tabs
                            className="bg-transparent hover:bg-white/10 text-white font-medium py-3 px-6 rounded-full border border-white/20 transition-colors flex items-center"
                        >
                            My Resume
                        </a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex space-x-6 text-gray-400">
                        <a href="#" className="hover:text-[#15bdbd] transition-colors"><X size={24} /></a>
                        <a href="https://www.linkedin.com/in/komal-singh-079782250" className="hover:text-[#15bdbd] transition-colors"><Linkedin size={24} /></a>
                        <a href="https://www.instagram.com/ksingh_2003" className="hover:text-[#15bdbd] transition-colors"><Instagram size={24} /></a>
                        <a href="#" className="hover:text-[#15bdbd] transition-colors"><Github size={24} /></a>
                    </motion.div>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    className="md:w-1/2 flex justify-center md:justify-end "
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                >
                    <div className="relative group w-72 h-72 md:w-96 md:h-96">
                        <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                        <div className="relative w-full h-full bg-black rounded-full flex items-center justify-center animate-bounce-slow">
                            <img
                                src="/look.jpg" // Replace with your actual image URL
                                alt="Komal Singh"
                                className="w-[95%] h-[95%] object-cover rounded-full drop-shadow-[0_0_20px_rgba(21,189,189,0.6)]"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

           
        </section>
    );
};

export default HeroSection;