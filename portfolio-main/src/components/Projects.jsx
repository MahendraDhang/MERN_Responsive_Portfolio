
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
    const [activeModalProject, setActiveModalProject] = useState(null);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 90,
                damping: 20,
            },
        },
    };

    const previewVariants = {
        initial: { scale: 1, filter: "brightness(0.95)" },
        hover: {
            scale: 1.03,
            filter: "brightness(1.02)",
            transition: { duration: 0.35, ease: "easeOut" },
        },
    };

    const projectCatalog = [
        // 1. WANDERLUST
        {
            id: "wanderlust",
            title: "Wanderlust",
            subtitle:
                "A full-stack Airbnb-style application built using Node.js, Express.js, MongoDB, and EJS. Users can register, log in, create listings, upload images, leave reviews, and explore properties with interactive maps.",
            isFeatured: true,
            stack: [
                "Node.js",
                "Express.js",
                "MongoDB",
                "EJS",
                "Bootstrap",
                "Passport.js",
                "Cloudinary",
                "Mapbox",
            ],
            features: [
                "Authentication",
                "Property Listings",
                "Reviews & Ratings",
                "Image Upload",
                "Interactive Maps",
                "CRUD Operations",
            ],
            liveUrl: "https://project-wanderlust-clone.onrender.com/",
            githubUrl: "https://github.com/MahendraDhang/Wanderlust-clone.git",
            renderPreview: () => (
                <motion.div
                    variants={previewVariants}
                    className="w-full h-full bg-[#080808] border border-white/[0.05] rounded-xl p-4 flex flex-col gap-4 overflow-hidden select-none"
                >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">
                            Wanderlust
                        </span>
                        <span className="w-2 h-2 rounded-xl bg-white animate-pulse" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 h-full text-[9px]">
                        <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-2 flex flex-col gap-2">
                            <span className="text-zinc-500 font-bold border-b border-white/5 pb-1">
                                Listings
                            </span>
                            <div className="bg-[#0b0b0b] border border-white/10 rounded-xl p-2 text-[8px] text-zinc-300">
                                Mountain Cabin
                            </div>
                            <div className="bg-[#0b0b0b] border border-white/5 rounded-xl p-2 text-[8px] text-zinc-300">
                                Beach Villa
                            </div>
                        </div>

                        <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-2 flex flex-col gap-2">
                            <span className="text-zinc-300 font-bold border-b border-white/5 pb-1">
                                Reviews
                            </span>
                            <div className="bg-[#0b0b0b] border border-white/20 rounded-xl p-2 text-[8px] text-white">
                                ⭐⭐⭐⭐⭐ Great Stay
                            </div>
                        </div>

                        <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-2 flex flex-col gap-2">
                            <span className="text-zinc-500 font-bold border-b border-white/5 pb-1">
                                Account
                            </span>
                            <div className="bg-[#0b0b0b] border border-white/5 rounded-xl p-2 text-[8px] text-zinc-500 line-through">
                                Login / Register
                            </div>
                        </div>
                    </div>
                </motion.div>
            ),
        },

        // 2. ZERODHA CLONE
        {
            id: "zerodha",
            title: "Zerodha Clone",
            subtitle:
                "A full-stack stock trading platform-inspired application featuring user authentication, dashboard, holdings, positions, orders, funds, and watchlist management.",
            isFeatured: false,
            stack: [
                "React.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "JWT",
                "REST APIs",
            ],
            features: [
                "User Authentication",
                "Dashboard",
                "Holdings",
                "Positions",
                "Orders",
                "Watchlist",
                "Funds Management",
            ],
            githubUrl: "https://github.com/MahendraDhang/zerodhaproject.git",
            renderPreview: () => (
                <motion.div
                    variants={previewVariants}
                    className="w-full h-full bg-[#080808] border border-white/[0.05] rounded-xl p-4 flex flex-col gap-4 overflow-hidden select-none"
                >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">
                            Zerodha Dashboard
                        </span>
                        <span className="text-[8px] text-white bg-white/10 px-2 py-1 rounded">
                            TRADING
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[9px]">
                        {["Holdings", "Orders", "Positions", "Funds"].map((item) => (
                            <div
                                key={item}
                                className="bg-white/[0.04] border border-white/5 rounded-xl p-3"
                            >
                                <span className="text-zinc-500">{item}</span>
                                <p className="text-white font-bold mt-2">
                                    {item === "Holdings"
                                        ? "Portfolio"
                                        : item === "Orders"
                                        ? "Order Book"
                                        : item === "Positions"
                                        ? "Market Data"
                                        : "Balance"}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            ),
        },

        // 3. SIH 2026 PROJECT
        {
            id: "sih26166",
            title: "Multi-Modal Lunar Image Correspondence",
            subtitle:
                "A Smart India Hackathon 2026 project focused on image correspondence using Chandrayaan-2 OHRC, TMC, and IIRS images, addressing variations in scale and sun angle.",
            isFeatured: false,
            stack: [
                "Python",
                "OpenCV",
                "NumPy",
                "React.js",
                "FastAPI",
            ],
            features: [
                "Image Matching",
                "Feature Detection",
                "Image Correspondence",
                "Scale Invariance",
                "Sun Angle Invariance",
            ],
            githubUrl: "https://github.com/MahendraDhang/SIH26166.git",
            liveUrl: "https://sih-26166.vercel.app/",
            renderPreview: () => (
                <motion.div
                    variants={previewVariants}
                    className="w-full h-full bg-[#080808] border border-white/[0.05] rounded-xl p-4 flex flex-col gap-4 overflow-hidden select-none"
                >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">
                            Lunar Image Analysis
                        </span>
                        <span className="text-[8px] text-white bg-white/10 px-2 py-1 rounded">
                            SIH 2026
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 h-full">
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 flex flex-col justify-center">
                            <span className="text-[9px] text-zinc-500">
                                Image 01
                            </span>
                            <div className="mt-3 h-16 rounded-lg bg-gradient-to-br from-zinc-700 to-black border border-white/10" />
                            <span className="text-[9px] text-zinc-300 mt-2">
                                Reference Image
                            </span>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 flex flex-col justify-center">
                            <span className="text-[9px] text-zinc-500">
                                Image 02
                            </span>
                            <div className="mt-3 h-16 rounded-lg bg-gradient-to-br from-zinc-600 to-black border border-white/10" />
                            <span className="text-[9px] text-zinc-300 mt-2">
                                Target Image
                            </span>
                        </div>
                    </div>
                </motion.div>
            ),
        },

        // 4. TODO LIST
        {
            id: "todo-list",
            title: "Todo List Web App",
            subtitle:
                "A task management web application designed to help users organize daily activities and manage their tasks through an interactive web interface.",
            isFeatured: false,
            stack: [
                "HTML",
                "CSS",
                "JavaScript",
            ],
            features: [
                "Task Management",
                "Task Organization",
                "Interactive Interface",
                "Responsive Design",
            ],
            githubUrl: "https://github.com/MahendraDhang/CodeOrbit_TodoListWebApp.git",
            renderPreview: () => (
                <motion.div
                    variants={previewVariants}
                    className="w-full h-full bg-[#080808] border border-white/[0.05] rounded-xl p-4 flex flex-col gap-4 overflow-hidden select-none"
                >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">
                            Todo List
                        </span>
                        <span className="text-[8px] text-white bg-white/10 px-2 py-1 rounded">
                            TASKS
                        </span>
                    </div>

                    <div className="flex flex-col gap-3 text-[9px]">
                        <div className="bg-white/[0.04] border border-white/10 rounded-lg p-3 text-zinc-300">
                            ✓ Complete project
                        </div>
                        <div className="bg-white/[0.04] border border-white/10 rounded-lg p-3 text-zinc-300">
                            ✓ Practice coding
                        </div>
                        <div className="bg-white/[0.04] border border-white/10 rounded-lg p-3 text-zinc-400">
                            ○ Learn new technologies
                        </div>
                    </div>
                </motion.div>
            ),
        },

        // 5. AMAZON CLONE
        {
            id: "amazon-clone",
            title: "Amazon Clone",
            subtitle:
                "Responsive Amazon homepage clone built using HTML and CSS with modern layouts, product sections, responsive navbar, and clean UI.",
            isFeatured: false,
            stack: ["HTML", "CSS"],
            features: [
                "Responsive Layout",
                "Navigation Bar",
                "Hero Banner",
                "Product Cards",
            ],
            liveUrl: "https://mahendradhang.github.io/amazon-clone/",
            githubUrl: "https://github.com/MahendraDhang/amazon-clone.git",
            renderPreview: () => (
                <motion.div
                    variants={previewVariants}
                    className="w-full h-full bg-[#080808] border border-white/[0.05] rounded-xl p-4 flex flex-col gap-4 overflow-hidden select-none"
                >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">
                            Amazon Clone
                        </span>
                        <span className="text-[8px] text-white font-bold bg-white/10 px-2 py-1 rounded-xl">
                            LIVE
                        </span>
                    </div>

                    <div className="flex flex-col gap-2 h-full text-[9px]">
                        <div className="self-start bg-white/[0.03] border border-white/[0.06] rounded-xl p-2 max-w-[85%] text-zinc-300">
                            Search for products...
                        </div>
                        <div className="self-end bg-zinc-900/40 border border-white/10 rounded-xl p-2 max-w-[85%] text-white flex flex-col gap-2">
                            <span className="font-bold">Today's Deal</span>
                            <span>Wireless Headphones - ₹1,999</span>
                        </div>
                    </div>
                </motion.div>
            ),
        },

        // 6. CALCULATOR
        {
            id: "calculator",
            title: "Calculator",
            subtitle:
                "A responsive calculator built with HTML, CSS and JavaScript supporting all basic arithmetic operations with a modern UI.",
            isFeatured: false,
            stack: ["HTML", "CSS", "JavaScript"],
            features: [
                "Responsive Design",
                "Arithmetic Operations",
                "Clean UI",
                "Interactive Buttons",
            ],
            liveUrl: "https://mahendradhang.github.io/simple-calculator/",
            githubUrl: "https://github.com/MahendraDhang/simple-calculator.git",
            renderPreview: () => (
                <motion.div
                    variants={previewVariants}
                    className="w-full h-full bg-[#080808] border border-white/[0.05] rounded-xl p-4 flex flex-col gap-2 overflow-hidden select-none"
                >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">
                            Calculator
                        </span>
                        <span className="text-[8px] text-white font-bold bg-white/10 px-2 py-1 rounded-xl">
                            Ready
                        </span>
                    </div>

                    <div className="flex flex-col gap-2 h-full text-[9px]">
                        <span className="text-zinc-300 font-medium">
                            12 + 8 = ?
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="bg-[#0b0b0b] border border-white/5 rounded-xl p-2 text-center text-zinc-400">
                                12 + 8
                            </div>
                            <div className="bg-white/10 border border-white/20 rounded-xl p-2 text-center text-white font-bold">
                                20
                            </div>
                        </div>
                    </div>
                </motion.div>
            ),
        },
    ];

    const featuredProject = projectCatalog.find((p) => p.isFeatured);
    const standardProjects = projectCatalog.filter((p) => !p.isFeatured);

    return (
        <>
            <section
                id="projects"
                className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex items-center justify-center py-28 sm:py-36 select-none"
            >
                <div className="absolute top-[30%] left-[-16%] h-[384px] w-[384px] rounded-3xl bg-white/[0.025] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />

                <div className="absolute bottom-[20%] right-[-16%] h-[384px] w-[384px] rounded-3xl bg-white/[0.025] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />

                <div
                    className="absolute inset-0 opacity-[0.04] pointer-events-none -z-10"
                    style={{
                        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0)",
                        backgroundSize: "32px 32px",
                    }}
                    aria-hidden="true"
                />

                <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8">

                    <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
                        <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white text-xs sm:text-sm font-semibold tracking-wide mb-4 backdrop-blur-md">
                            MY PROJECTS
                        </div>

                        <h2 className="text-5xl sm:text-6xl font-black tracking-tight text-white mb-4">
                            My{" "}
                            <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-black">
                                Projects
                            </span>
                        </h2>

                        <p className="text-zinc-400 text-sm sm:text-base max-w-md">
                            A collection of full-stack web applications and frontend projects showcasing my skills in web development, responsive design, and modern technologies.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col gap-12 sm:gap-16"
                    >

                        {/* FEATURED PROJECT */}
                        {featuredProject && (
                            <motion.div
                                variants={cardVariants}
                                whileHover="hover"
                                animate="initial"
                                style={{ translateZ: 0 }}
                                className="relative group rounded-2xl border border-white/[0.06] border-t-white/[0.15] bg-white/[0.03] backdrop-blur-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_24px_48px_rgba(0,0,0,0.65)] overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                                tabIndex="0"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <div className="absolute top-4 right-4 bg-white/[0.04] backdrop-blur-md border border-white/[0.12] text-white font-bold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] select-none">
                                    FEATURED
                                </div>

                                <div className="lg:col-span-5 h-[192px] sm:h-[256px] lg:h-full min-h-[224px] relative overflow-hidden rounded-xl">
                                    {featuredProject.renderPreview()}
                                </div>

                                <div className="lg:col-span-7 flex flex-col justify-between items-start">
                                    <div className="w-full">
                                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 leading-tight">
                                            {featuredProject.title}
                                        </h3>

                                        <p className="text-zinc-400 text-sm mb-6 font-medium leading-relaxed">
                                            {featuredProject.subtitle}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {featuredProject.features.map((feature, fIdx) => (
                                                <motion.span
                                                    key={fIdx}
                                                    whileHover={{
                                                        scale: 1.08,
                                                        y: -2,
                                                        borderColor: "rgba(255, 255, 255, 0.3)",
                                                    }}
                                                    transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                                    className="text-[9px] font-bold text-zinc-400 bg-white/[0.02] border border-white/[0.08] px-2.5 py-1 rounded-xl uppercase tracking-wider cursor-pointer"
                                                    tabIndex="0"
                                                >
                                                    {feature}
                                                </motion.span>
                                            ))}
                                        </div>

                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {featuredProject.stack.map((tech, tIdx) => (
                                                <motion.span
                                                    key={tIdx}
                                                    whileHover={{
                                                        scale: 1.08,
                                                        y: -2,
                                                        borderColor: "rgba(255, 255, 255, 0.3)",
                                                    }}
                                                    transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                                    className="text-[10px] font-bold text-white bg-white/[0.05] border border-white/12 px-2.5 py-1 rounded-xl cursor-pointer"
                                                    tabIndex="0"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 w-full sm:w-auto">
                                        <motion.a
                                            href={featuredProject.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ y: -2, boxShadow: "0 0 20px rgba(255, 255, 255, 0.25)" }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-gradient-to-r from-white to-zinc-200 px-6 py-4 font-bold text-[#050505] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] w-full sm:w-auto text-center"
                                        >
                                            <FaExternalLinkAlt className="text-xs" />
                                            Live Demo
                                        </motion.a>

                                        <motion.a
                                            href={featuredProject.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ y: -2, boxShadow: "0 0 20px rgba(255, 255, 255, 0.08)" }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-6 py-4 font-bold text-zinc-300 hover:text-white transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] w-full sm:w-auto text-center"
                                        >
                                            <FaGithub className="text-sm" />
                                            GitHub
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* OTHER PROJECTS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {standardProjects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    variants={cardVariants}
                                    whileHover="hover"
                                    animate="initial"
                                    style={{ translateZ: 0 }}
                                    className="relative group rounded-2xl border border-white/[0.06] border-t-white/[0.15] bg-white/[0.03] backdrop-blur-3xl p-6 flex flex-col justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_16px_32px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                                    tabIndex="0"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                    <div className="w-full">
                                        <div className="h-[176px] w-full mb-6 overflow-hidden rounded-xl">
                                            {project.renderPreview()}
                                        </div>

                                        <h3 className="text-xl font-extrabold text-white mb-2 leading-tight group-hover:text-white transition-colors duration-300">
                                            {project.title}
                                        </h3>

                                        <p className="text-zinc-500 text-xs mb-6 font-semibold leading-relaxed">
                                            {project.subtitle}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.stack.map((tech, tIdx) => (
                                                <motion.span
                                                    key={tIdx}
                                                    whileHover={{
                                                        scale: 1.08,
                                                        y: -2,
                                                        borderColor: "rgba(255, 255, 255, 0.3)",
                                                    }}
                                                    transition={{ type: "spring", stiffness: 350, damping: 15 }}
                                                    className="text-[9px] font-bold text-white bg-white/[0.05] border border-white/12 px-2 py-1 rounded-xl cursor-pointer"
                                                    tabIndex="0"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 w-full pt-4 border-t border-white/[0.04]">

                                        {/* LIVE DEMO - Only when URL exists */}
                                        {project.liveUrl && (
                                            <motion.a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ y: -2, boxShadow: "0 0 20px rgba(255, 255, 255, 0.25)" }}
                                                whileTap={{ scale: 0.98 }}
                                                transition={{ duration: 0.25, ease: "easeOut" }}
                                                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.02] px-4 py-2 font-bold text-white transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] text-[11px] text-center"
                                            >
                                                <FaExternalLinkAlt className="text-[9px]" />
                                                Live Demo
                                            </motion.a>
                                        )}

                                        {/* GITHUB */}
                                        <motion.a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ y: -2, boxShadow: "0 0 20px rgba(255, 255, 255, 0.08)" }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2 font-bold text-zinc-300 hover:text-white transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] text-[11px] text-center"
                                        >
                                            <FaGithub className="text-xs" />
                                            GitHub
                                        </motion.a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ORIGINAL LIVE DEMO MODAL PRESERVED */}
            <AnimatePresence>
                {activeModalProject && (
                    <LiveDemoModal
                        project={activeModalProject}
                        onClose={() => setActiveModalProject(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}

function LiveDemoModal({ project, onClose }) {
    const modalRef = useRef(null);

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const focusableElementsString =
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

        const modalElement = modalRef.current;
        const previousActiveElement = document.activeElement;

        const focusableElements = Array.from(
            modalElement.querySelectorAll(focusableElementsString)
        );

        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement =
            focusableElements[focusableElements.length - 1];

        if (firstFocusableElement) {
            firstFocusableElement.focus();
        }

        const handleKeyDown = (e) => {
            if (e.key === "Tab") {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            } else if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "unset";
            document.removeEventListener("keydown", handleKeyDown);

            if (
                previousActiveElement &&
                typeof previousActiveElement.focus === "function"
            ) {
                previousActiveElement.focus();
            }
        };
    }, [onClose]);

    const handleBackdropClick = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={handleBackdropClick}
        >
            <motion.div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                aria-describedby="modal-desc"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-lg overflow-hidden rounded-[24px] border border-white/10 bg-[#080808]/85 p-8 backdrop-blur-xl shadow-2xl flex flex-col gap-6"
            >
                <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute top-6 right-6 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>

                <div className="flex flex-col gap-2">
                    <h2
                        id="modal-title"
                        className="text-3xl font-extrabold text-white flex items-center gap-3 select-none"
                    >
                        🚧 Live Demo
                    </h2>
                </div>

                <div
                    id="modal-desc"
                    className="flex flex-col gap-4 text-zinc-300 text-sm sm:text-base leading-relaxed select-none"
                >
                    <p className="font-medium">
                        This project is currently being optimized for deployment.
                    </p>
                    <p className="text-zinc-400">
                        The source code is available on GitHub.
                    </p>
                    <p className="text-zinc-400">
                        Thank you for your interest.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
                    <button
                        onClick={onClose}
                        className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-white to-zinc-200 px-6 py-3 font-bold text-[#050505] cursor-pointer hover:bg-zinc-200 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white text-sm"
                    >
                        Got It
                    </button>

                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-6 py-3 font-bold text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white text-sm"
                    >
                        <FaGithub className="text-base" />
                        View GitHub
                    </a>
                </div>
            </motion.div>
        </div>
    );
}

export default Projects;
