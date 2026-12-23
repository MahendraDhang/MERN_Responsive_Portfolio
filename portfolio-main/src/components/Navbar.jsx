import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "projects", label: "Projects" },
        { id: "contact", label: "Contact" }
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50">
            <div className="max-w-7xl mx-auto mt-4 px-6 relative">
                
                {/* Floating Island Navigation Card Container */}
                <div 
                    className={`backdrop-blur-2xl rounded-2xl px-6 py-4 flex items-center justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),_0_10px_30px_rgba(0,0,0,0.6)] border transition-all duration-300 ${
                        scrolled 
                            ? "bg-[#0b0b0b]/90 border-white/[0.12] border-t-white/[0.18]" 
                            : "bg-[#0b0b0b]/80 border-white/[0.08] border-t-white/[0.12]"
                    }`}
                >
                    {/* Brand Logo */}
                    <Link 
                        to="home" 
                        smooth={true} 
                        duration={500} 
                        className="text-2xl font-bold tracking-wide cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 rounded-xl"
                    >
                        MD<span className="text-white">.</span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex gap-8 items-center">
                        {navItems.map((item) => (
                            <Link
                                key={item.id}
                                to={item.id}
                                spy={true}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                onSetActive={() => setActiveSection(item.id)}
                                className="relative cursor-pointer py-2 px-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 rounded-xl group/link"
                            >
                                <motion.span 
                                    whileHover={{ y: -2, textShadow: "0 0 8px rgba(255,255,255,0.6)" }}
                                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                    className={`inline-block transition-colors duration-300 ${
                                        activeSection === item.id ? "text-white font-semibold" : "text-zinc-400 group-hover/link:text-white"
                                    }`}
                                >
                                    {item.label}
                                </motion.span>
                                {activeSection === item.id && (
                                    <motion.div
                                        layoutId="activeUnderline"
                                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Social networks & Mobile toggle wrapper */}
                    <div className="flex items-center gap-4 text-xl">
                        
                        {/* GitHub & LinkedIn Desktop links */}
                        <div className="flex gap-4 text-xl">
                            <a
                                href="https://github.com/MahendraDhang"
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-400 hover:text-white duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 rounded-xl p-2"
                                aria-label="GitHub profile link"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/mahendra-dhangar-175808370/"
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-400 hover:text-white duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 rounded-xl p-2"
                                aria-label="LinkedIn profile link"
                            >
                                <FaLinkedin />
                            </a>
                        </div>

                        {/* Mobile Drawer Trigger toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden text-zinc-400 hover:text-white p-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors cursor-pointer"
                            aria-label="Toggle Navigation Menu"
                        >
                            {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
                        </button>

                    </div>
                </div>

                {/* Mobile Drawer Navigation Panel Reveal */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="absolute top-[calc(100%+8px)] left-6 right-6 p-6 rounded-2xl bg-[#0b0b0b]/95 border border-white/[0.08] border-t-white/[0.12] backdrop-blur-3xl shadow-2xl md:hidden flex flex-col gap-4 z-40"
                        >
                            {navItems.map((item) => (
                                <Link
                                    key={item.id}
                                    to={item.id}
                                    spy={true}
                                    smooth={true}
                                    duration={500}
                                    offset={-80}
                                    onClick={() => setIsOpen(false)}
                                    onSetActive={() => setActiveSection(item.id)}
                                    className="relative cursor-pointer py-2 px-3 text-sm font-medium transition-colors duration-300 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    <span className={activeSection === item.id ? "text-white font-semibold" : "text-zinc-400 hover:text-white"}>
                                        {item.label}
                                    </span>
                                </Link>
                            ))}
                            
                            {/* Social Media anchors in mobile menu drawer */}
                            <div className="flex gap-4 text-xl border-t border-white/[0.05] pt-4 mt-2">
                                <a
                                    href="https://github.com/MahendraDhang"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-zinc-400 hover:text-white p-2 rounded-xl"
                                    aria-label="GitHub profile link"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <FaGithub />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/mahendra-dhangar-175808370/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-zinc-400 hover:text-white p-2 rounded-xl"
                                    aria-label="LinkedIn profile link"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <FaLinkedin />
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </nav>
    );
}

export default Navbar;