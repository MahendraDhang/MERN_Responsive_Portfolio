import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../assets/profile.png";
import { FaGithub, FaLinkedin, FaDownload, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiJavascript } from "react-icons/si";

function Hero() {
    const github = "https://github.com/MahendraDhang";
    const linkedin = "https://www.linkedin.com/in/mahendra-dhangar-175808370/";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.15,
            },
        },
    };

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

    const floatTransition = (delay = 0) => ({
        y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
        },
        rotate: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
        },
    });

    return (
        <section 
            id="home"
            className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex items-center justify-center pt-52 pb-32 lg:pt-44 select-none"
        >
            {/* Animated noise CSS injector */}
            <style dangerouslySetInnerHTML={{__html: " \
                @keyframes noise-anim { \
                    0% { transform: translate(0, 0); } \
                    10% { transform: translate(-1%, -1%); } \
                    20% { transform: translate(-2%, 1%); } \
                    30% { transform: translate(1%, -2%); } \
                    40% { transform: translate(-1%, 3%); } \
                    50% { transform: translate(-2%, 1%); } \
                    60% { transform: translate(1%, 2%); } \
                    70% { transform: translate(3%, -1%); } \
                    80% { transform: translate(-2%, 1%); } \
                    90% { transform: translate(1%, -2%); } \
                    100% { transform: translate(0, 0); } \
                } \
                .animate-noise { \
                    animation: noise-anim 0.3s steps(4) infinite; \
                } \
            "}} />

            {/* Background Texture Overlay (Animated Noise) */}
            <div 
                className="absolute -inset-[50%] w-[200%] h-[200%] opacity-[0.015] pointer-events-none z-20 mix-blend-overlay animate-noise"
                style={{
                    backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')",
                }}
                aria-hidden="true"
            />

            {/* Very Subtle Grid Pattern */}
            <div 
                className="absolute inset-0 opacity-[0.04] pointer-events-none z-0"
                style={{
                    backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0)",
                    backgroundSize: "32px 32px",
                }}
                aria-hidden="true"
            />

            {/* Soft Vignette Overlay to Frame Content */}
            <div 
                className="absolute inset-0 pointer-events-none z-10 bg-[radial-gradient(circle_at_center,transparent_40%,#050505_100%)] opacity-85"
                aria-hidden="true"
            />

            {/* Prominent Animated Blurred Blobs (White Glow) */}
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    x: [-32, 32, -32],
                    y: [-24, 24, -24],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{ willChange: "transform" }}
                className="absolute top-[16%] left-[8%] h-[384px] w-[384px] sm:h-[480px] sm:w-[480px] rounded-3xl bg-white/[0.035] blur-[128px] pointer-events-none z-0"
                aria-hidden="true"
            />
            <motion.div
                animate={{
                    scale: [1.1, 0.9, 1.1],
                    x: [32, -32, 32],
                    y: [24, -24, 24],
                }}
                transition={{
                    duration: 16,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{ willChange: "transform" }}
                className="absolute bottom-[16%] right-[8%] h-[416px] w-[416px] sm:h-[512px] sm:w-[512px] rounded-3xl bg-white/[0.035] blur-[128px] pointer-events-none z-0"
                aria-hidden="true"
            />

            {/* Responsive Main Layout Container */}
            <div className="relative z-10 mx-auto max-w-7xl w-full px-8 sm:px-8 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24 xl:gap-32">
                
                {/* LEFT SIDE (Profile Image Card) */}
                <div className="w-full lg:w-[45%] flex justify-center items-center relative z-10">
                    <div 
                        className="absolute -inset-8 bg-white/[0.02] rounded-3xl blur-3xl opacity-60 -z-10 pointer-events-none" 
                        aria-hidden="true"
                    />

                    {/* Floating Container Frame */}
                    <motion.div
                        animate={{
                            y: [-8, 8, -8],
                            rotate: [-0.5, 0.5, -0.5]
                        }}
                        transition={floatTransition(0)}
                        style={{ willChange: "transform" }}
                        className="relative group p-2 rounded-3xl"
                    >
                        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-white/25 via-zinc-500/10 to-white/25 blur-[1px] opacity-75 group-hover:opacity-100 transition duration-500" />

                        {/* Large Glassmorphism Card Frame */}
                        <motion.div
                            whileHover={{
                                scale: 1.02,
                                borderColor: "rgba(255, 255, 255, 0.25)",
                                boxShadow: "0 40px 100px -20px rgba(255, 255, 255, 0.15), inset 0 1px 2px rgba(255, 255, 255, 0.1)",
                            }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="relative p-4 sm:p-4 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/[0.1] overflow-hidden shadow-[0_32px_80px_-16px_rgba(0,0,0,0.95)]"
                            style={{ translateZ: 0 }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
                            
                            <img
                                src={profile}
                                alt="Mahendra Dhangar Portrait"
                                loading="eager"
                                fetchpriority="high"
                                className="relative z-10 w-[256px] h-[360px] sm:w-[304px] sm:h-[424px] md:w-[352px] md:h-[472px] lg:w-[384px] lg:h-[520px] rounded-2xl object-cover object-top border border-white/5 select-none pointer-events-none"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Floating Tech stack Icons */}
                    <div className="absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
                        
                        {/* React Icon */}
                        <motion.div
                            animate={{
                                y: [0, -8, 0],
                                x: [0, 8, 0]
                            }}
                            transition={floatTransition(0.2)}
                            style={{ willChange: "transform" }}
                            className="absolute top-2 -right-2 sm:-right-4 pointer-events-auto"
                        >
                            <motion.div
                                whileHover={{
                                    scale: 1.12,
                                    rotate: 8,
                                    y: -6,
                                    borderColor: "rgba(255, 255, 255, 0.4)",
                                    boxShadow: "0 0 24px rgba(255, 255, 255, 0.25)"
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center bg-white/[0.04] backdrop-blur-xl border border-white/12 shadow-lg text-zinc-300 hover:text-white text-lg sm:text-xl cursor-pointer transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                                title="React"
                                tabIndex="0"
                                role="button"
                                aria-label="React tech badge"
                            >
                                <FaReact className="animate-[spin_16s_linear_infinite]" />
                            </motion.div>
                        </motion.div>

                        {/* Node.js Icon */}
                        <motion.div
                            animate={{
                                y: [0, 8, 0],
                                x: [0, -8, 0]
                            }}
                            transition={floatTransition(0.7)}
                            style={{ willChange: "transform" }}
                            className="absolute top-[32%] -left-4 sm:-left-6 pointer-events-auto"
                        >
                            <motion.div
                                whileHover={{
                                    scale: 1.12,
                                    rotate: 8,
                                    y: -6,
                                    borderColor: "rgba(255, 255, 255, 0.4)",
                                    boxShadow: "0 0 24px rgba(255, 255, 255, 0.25)"
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center bg-white/[0.04] backdrop-blur-xl border border-white/12 shadow-lg text-zinc-300 hover:text-white text-lg sm:text-xl cursor-pointer transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                                title="Node.js"
                                tabIndex="0"
                                role="button"
                                aria-label="Node.js tech badge"
                            >
                                <FaNodeJs />
                            </motion.div>
                        </motion.div>

                        {/* MongoDB Icon */}
                        <motion.div
                            animate={{
                                y: [0, -8, 0],
                                x: [0, -8, 0]
                            }}
                            transition={floatTransition(1.1)}
                            style={{ willChange: "transform" }}
                            className="absolute bottom-4 -left-2 sm:-left-4 pointer-events-auto"
                        >
                            <motion.div
                                whileHover={{
                                    scale: 1.12,
                                    rotate: 8,
                                    y: -6,
                                    borderColor: "rgba(255, 255, 255, 0.4)",
                                    boxShadow: "0 0 24px rgba(255, 255, 255, 0.25)"
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center bg-white/[0.04] backdrop-blur-xl border border-white/12 shadow-lg text-zinc-300 hover:text-white text-lg sm:text-xl cursor-pointer transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                                title="MongoDB"
                                tabIndex="0"
                                role="button"
                                aria-label="MongoDB tech badge"
                            >
                                <SiMongodb />
                            </motion.div>
                        </motion.div>

                        {/* JavaScript Icon */}
                        <motion.div
                            animate={{
                                y: [0, 8, 0],
                                x: [0, 8, 0]
                            }}
                            transition={floatTransition(1.5)}
                            style={{ willChange: "transform" }}
                            className="absolute bottom-[24%] -right-4 sm:-right-6 pointer-events-auto"
                        >
                            <motion.div
                                whileHover={{
                                    scale: 1.12,
                                    rotate: 8,
                                    y: -6,
                                    borderColor: "rgba(255, 255, 255, 0.4)",
                                    boxShadow: "0 0 24px rgba(255, 255, 255, 0.25)"
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center bg-white/[0.04] backdrop-blur-xl border border-white/12 shadow-lg text-zinc-300 hover:text-white text-lg sm:text-xl cursor-pointer transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                                title="JavaScript"
                                tabIndex="0"
                                role="button"
                                aria-label="JavaScript tech badge"
                            >
                                <SiJavascript />
                            </motion.div>
                        </motion.div>
                    </div>

                </div>

                {/* RIGHT SIDE (Content) */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full lg:w-[55%] flex flex-col items-start"
                >
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/[0.04] border border-white/[0.1] hover:border-white/25 text-white text-xs sm:text-sm font-semibold tracking-wide mb-6 backdrop-blur-md hover:bg-white/[0.06] transition-all duration-300 cursor-default"
                    >
                        <motion.span
                            animate={{ rotate: [0, 16, -8, 16, -8, 8, 0, 0] }}
                            transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                repeatDelay: 1.5,
                                ease: "easeInOut",
                            }}
                            className="inline-block origin-bottom-right"
                        >
                            👋
                        </motion.span>
                        Hello, I'm
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[1.02] text-white mb-4 font-sans antialiased subpixel-antialiased"
                    >
                        Mahendra <br />
                        <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-black">Dhangar</span>
                    </motion.h1>

                    <motion.div 
                        variants={itemVariants} 
                        className="h-8 sm:h-12 md:h-12 w-full overflow-hidden flex items-center mb-6 whitespace-nowrap"
                    >
                        <TypeAnimation
                            sequence={[
                                       "Full Stack Developer",
                                        2000,
                                        "MERN Stack Developer",
                                        2000,
                                        "DSA Enthusiast",
                                        2000,
                                        "React Developer",
                                        2000,
                                        "Problem Solver",
                                        2000,
                                    ]}
                            wrapper="span"
                            speed={65}
                            deletionSpeed={40}
                            repeat={Infinity}
                            className="text-xl sm:text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent block"
                        />
                    </motion.div>

                    <motion.p
                        variants={itemVariants}
                        className="text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg mb-8 select-text"
                    >
                        Passionate Full Stack Developer and Computer Science Engineering student with strong skills in the MERN Stack. I enjoy building modern, responsive web applications, solving Data Structures & Algorithms problems, and continuously learning new technologies to create impactful software solutions.
                    </motion.p>

                    <motion.div 
                        variants={itemVariants} 
                        className="flex flex-wrap gap-4 w-full sm:w-auto"
                    >
                        <motion.a
                            href="/resume/Mahendra_Dhangar_resume.pdf"
                            download="Mahendra_Dhangar_resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ 
                                scale: 1.02, 
                                y: -2,
                                boxShadow: "0 0 24px rgba(255, 255, 255, 0.25)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="relative group overflow-hidden flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-gradient-to-r from-white to-zinc-200 hover:from-white hover:to-white px-6 py-4 font-semibold text-[#050505] transition-all duration-300 cursor-pointer w-full sm:w-auto text-center focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                            aria-label="Download Resume PDF"
                        >
                            <FaDownload className="text-xs transition-transform duration-300 group-hover:translate-y-[2px]" />
                            Resume
                        </motion.a>

                        <motion.a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ 
                                scale: 1.02, 
                                y: -2,
                                boxShadow: "0 0 24px rgba(255, 255, 255, 0.08)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-xl px-6 py-4 font-semibold text-zinc-300 hover:text-white transition-all duration-300 cursor-pointer w-full sm:w-auto text-center focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                            aria-label="Visit GitHub Profile"
                        >
                            <FaGithub className="text-sm" />
                            GitHub
                        </motion.a>

                        <motion.a
                            href={linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ 
                                scale: 1.02, 
                                y: -2,
                                boxShadow: "0 0 24px rgba(255, 255, 255, 0.08)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-xl px-6 py-4 font-semibold text-zinc-300 hover:text-white transition-all duration-300 cursor-pointer w-full sm:w-auto text-center focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                            aria-label="Visit LinkedIn Profile"
                        >
                            <FaLinkedin className="text-sm" />
                            LinkedIn
                        </motion.a>
                    </motion.div>

                    {/* Stats Glass Cards */}
                    <motion.div
                        variants={containerVariants}
                        className="mt-12 sm:mt-16 grid grid-cols-3 gap-6 w-full"
                    >
                        {[
                            
                           { value: "6+", label: "Projects" },
                           { value: "4+", label: "Certifications" },
                           { value: "7.6", label: "CGPA" }

                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{
                                    y: -6,
                                    scale: 1.02,
                                    borderColor: "rgba(255, 255, 255, 0.3)",
                                    boxShadow: "0 24px 48px -16px rgba(255, 255, 255, 0.2), inset 0 1px 3px rgba(255, 255, 255, 0.2)",
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 120,
                                    damping: 14,
                                }}
                                className="relative group overflow-hidden rounded-xl border border-white/[0.08] border-t-white/20 bg-white/[0.04] backdrop-blur-3xl p-4.5 text-center transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),_0_8px_16px_rgba(0,0,0,0.6)]"
                                style={{ translateZ: 0 }}
                                tabIndex="0"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <h3 className={`text-xl sm:text-2xl md:text-3xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                    {stat.value}
                                </h3>
                                <p className="mt-2 text-[10px] sm:text-xs text-zinc-500 font-semibold tracking-wide group-hover:text-zinc-400 transition-colors duration-300">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                whileHover={{ opacity: 0.9, scale: 1.05 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 group cursor-pointer z-20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none rounded-xl p-2 transition-opacity duration-300"
                onClick={() => {
                    const aboutSection = document.getElementById("about");
                    if (aboutSection) {
                        aboutSection.scrollIntoView({ behavior: "smooth" });
                    } else {
                        window.scrollTo({
                            top: window.innerHeight,
                            behavior: "smooth"
                        });
                    }
                }}
                role="button"
                aria-label="Scroll down to about section"
                tabIndex="0"
            >
                <span className="text-[9px] uppercase tracking-[0.25em] text-zinc-500 group-hover:text-white transition-colors duration-300 font-semibold select-none">
                    Scroll Down
                </span>
                <div className="w-6 h-8 rounded-xl border border-zinc-700 group-hover:border-white/50 flex justify-center p-2 transition-colors duration-300">
                    <motion.div
                        animate={{
                            y: [0, 8, 0],
                            opacity: [1, 0.4, 1]
                        }}
                        transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        style={{ willChange: "transform" }}
                        className="w-1.5 h-1.5 rounded-full bg-zinc-500 group-hover:bg-white transition-colors duration-300"
                    />
                </div>
            </motion.div>
        </section>
    );
}

export default Hero;