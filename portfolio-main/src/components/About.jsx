import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { 
    FaRocket,
    FaLightbulb,
    FaUsers,
    FaFire
} from "react-icons/fa";

function About() {
    // Parent stagger container variants for synchronized entry
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    // Child entry animation variants
    const itemVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 90,
                damping: 18,
            },
        },
    };

    // Left profile card data definitions
    const profileDetails = [
        { icon: "👤", label: "Name", value: "Mahendra Dhangar", color: "bg-white/[0.01] border-white/[0.04]" },
        { icon: "🎓", label: "College", value: "Shri Ram Group of institutions College", color: "bg-white/[0.01] border-white/[0.04]" },
        { icon: "📚", label: "Degree", value: "B.Tech in computer science engineering", color: "bg-white/[0.01] border-white/[0.04]" },
        { icon: "📈", label: "CGPA", value: "7.6/10", color: "bg-white/[0.01] border-white/[0.04]" },
        { icon: "📍", label: "Graduation", value: "Expected 2028", color: "bg-white/[0.01] border-white/[0.04]" },
        { icon: "💻", label: "Role", value: "Full Stack Developer", color: "bg-white/[0.01] border-white/[0.04]" },
    ];

    // Journey timeline data definitions
    const timeline = [
        {
        year: "2024",
        title: "Started Learning C++, HTML, CSS & JavaScript"
    },
    {
        year: "2025",
        title: "Learned React, Node.js, Express & MongoDB"
    },
    {
        year: "2025",
        title: "Built Real-World MERN Stack Projects"
    },
    {
        year: "2026",
        title: "Learning Python, Exploring Generative AI"
    },
    {
        year: "Present",
        title: "Building Full Stack Applications & Improving DSA Skills"
    }
    ];

    // Feature cards definitions
    const features = [
    {
        icon: <FaRocket className="text-xl text-zinc-400" />,
        title: "Full Stack Developer",
        description: "Building responsive and scalable web applications using the MERN Stack with clean and maintainable code.",
        borderColor: "border-t-white/[0.08]",
        hoverGlow: "rgba(255,255,255,0.04)"
    },
    {
        icon: <FaLightbulb className="text-xl text-zinc-400" />,
        title: "DSA Enthusiast",
        description: "Passionate about solving Data Structures and Algorithms problems in C++ to strengthen logical thinking and problem-solving skills.",
        borderColor: "border-t-white/[0.08]",
        hoverGlow: "rgba(255,255,255,0.04)"
    },
    {
        icon: <FaUsers className="text-xl text-zinc-400" />,
        title: "Team Player",
        description: "Enjoy collaborating with teams using Git and GitHub while contributing to real-world development projects.",
        borderColor: "border-t-white/[0.08]",
        hoverGlow: "rgba(255,255,255,0.04)"
    },
    {
        icon: <FaFire className="text-xl text-zinc-400" />,
        title: "Continuous Learner",
        description: "Always exploring modern web technologies and improving development skills by building practical projects.",
        borderColor: "border-t-white/[0.08]",
        hoverGlow: "rgba(255,255,255,0.04)"
    }

    ];

    return (
        <section 
            id="about" 
            className="relative w-full bg-[#050505] overflow-hidden flex items-center justify-center py-16 sm:py-24 select-none"
        >
            {/* Minimal Ambient Background Gradient Glow Blobs */}
            <div className="absolute top-[20%] left-[-8%] h-[352px] w-[352px] rounded-3xl bg-white/[0.005] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />
            <div className="absolute bottom-[20%] right-[-8%] h-[352px] w-[352px] rounded-3xl bg-white/[0.005] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />

            {/* Content Wrapper */}
            <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8">
                
                {/* SECTION HEADER BLOCK */}
                <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-zinc-400 text-xs font-semibold tracking-wide mb-4 backdrop-blur-md">
                        ABOUT ME
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 font-sans antialiased subpixel-antialiased">
                        Know More <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-black">About Me</span>
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm max-w-md">
                        Passionate about building modern web applications and solving real-world problems through code.
                    </p>
                </div>

                {/* MAIN COLS GRID */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
                >
                    
                    {/* LEFT COLUMN: Profile Glass Card */}
                    <motion.div 
                        variants={itemVariants}
                        className="lg:col-span-5 w-full relative group"
                    >
                        <div className="absolute -inset-4 bg-white/[0.005] rounded-3xl blur-2xl opacity-60 -z-10" aria-hidden="true" />
                        
                        {/* High-quality Glass Container */}
                        <div className="relative p-6 sm:p-8 rounded-2xl bg-white/[0.015] backdrop-blur-3xl border border-white/[0.05] border-t-white/[0.12] shadow-[0_8px_24px_rgba(0,0,0,0.55)] overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

                            {/* Info Rows */}
                            <div className="flex flex-col gap-4 sm:gap-6">
                                {profileDetails.map((detail, idx) => (
                                    <div 
                                        key={idx} 
                                        className="flex items-center gap-4 group/item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] rounded-xl p-2"
                                        tabIndex="0"
                                    >
                                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border text-base transition-transform duration-300 group-hover/item:scale-105 ${detail.color}`}>
                                            {detail.icon}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] sm:text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">
                                                {detail.label}
                                            </span>
                                            <span className="text-sm sm:text-base text-zinc-400 font-medium tracking-wide">
                                                {detail.value}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN: Bio, Timeline, Features */}
                    <div className="lg:col-span-7 w-full flex flex-col gap-8">
                        
                        {/* Story Paragraphs block */}
                        <motion.div 
                            variants={itemVariants}
                            className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed select-text flex flex-col gap-4"
                        >
                            <p>
                                I am a Computer Science Engineering student passionate about Full Stack Web Development, Generative AI. I enjoy building scalable and user-friendly applications using the MERN Stack while continuously learning modern technologies.
                            </p>
                            <p>
                                 I have developed projects like Wanderlust (Airbnb Clone), Spotify Clone, Amazon Clone, To-Do List, and Calculator. I love solving Data Structures & Algorithms problems in C++ and aim to build innovative AI-powered applications that create real-world impact.
                            </p>
                        </motion.div>

                        {/* CTA button */}
                        <motion.div variants={itemVariants}>
                            <ScrollLink
                                to="contact"
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-gradient-to-r from-white to-zinc-200 px-6 py-4 font-semibold text-[#050505] shadow-[0_0_24px_rgba(255,255,255,0.12)] hover:shadow-[0_0_32px_rgba(255,255,255,0.25)] transition-all duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] w-fit"
                            >
                                Let's Connect
                            </ScrollLink>
                        </motion.div>

                        {/* Sub grid layout for Timeline and Feature Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mt-4">
                            
                            {/* Learning Journey Timeline */}
                            <motion.div 
                                variants={itemVariants}
                                className="md:col-span-5 flex flex-col"
                            >
                                <h3 className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-bold mb-6">
                                    Learning Journey
                                </h3>
                                <div className="relative pl-1">
                                    {/* Timeline track line */}
                                    <div className="absolute left-[12px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-white/20 via-zinc-500/10 to-transparent" aria-hidden="true" />
                                    
                                    <div className="flex flex-col gap-6">
                                        {timeline.map((item, idx) => (
                                            <div key={idx} className="relative pl-8 flex flex-col gap-2">
                                                {/* Bullet dot */}
                                                <div className="absolute left-2 top-2.5 w-2 h-2 rounded-xl bg-white border border-[#050505] shadow-[0_0_8px_rgba(255,255,255,0.8)]" aria-hidden="true" />
                                                <span className="text-[10px] font-bold text-white tracking-wider uppercase">
                                                    {item.year}
                                                </span>
                                                <span className="text-xs sm:text-sm text-zinc-300 font-medium leading-snug">
                                                    {item.title}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                            {/* Features Grid Layout */}
                            <div className="md:col-span-7 grid grid-cols-1 gap-4">
                                {features.map((feature, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover={{
                                            y: -4,
                                            scale: 1.015,
                                            borderColor: "rgba(255, 255, 255, 0.15)",
                                            boxShadow: `0 16px 24px -8px ${feature.hoverGlow}, inset 0 1px 2px rgba(255, 255, 255, 0.05)`,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 110,
                                            damping: 14,
                                        }}
                                        style={{ translateZ: 0 }}
                                        className="relative group overflow-hidden rounded-xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-3xl p-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_8px_16px_rgba(0,0,0,0.25)]"
                                        tabIndex="0"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                        
                                        <div className="flex items-center gap-4 mb-2">
                                            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/[0.02] border border-white/[0.04] transition-transform duration-300 group-hover:scale-110">
                                                {feature.icon}
                                            </div>
                                            <h4 className="text-xs sm:text-sm font-bold text-zinc-300 group-hover:text-white transition-colors duration-300">
                                                {feature.title}
                                            </h4>
                                        </div>
                                        <p className="text-[10px] sm:text-xs text-zinc-500 group-hover:text-zinc-400 leading-relaxed transition-colors duration-300">
                                            {feature.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>
        </section>
    );
}

export default About;
