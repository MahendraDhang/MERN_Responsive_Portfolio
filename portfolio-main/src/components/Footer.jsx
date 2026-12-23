import { Link } from "react-scroll";
import { animateScroll as scroll } from "react-scroll";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

function Footer() {
    const currentYear = new Date().getFullYear();

    const footerNavItems = [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "projects", label: "Projects" },
        { id: "contact", label: "Contact" }
    ];

    const socialLinks = [
        {
        icon: <FaGithub />,
        url: "https://github.com/MahendraDhang",
        label: "GitHub"
    },
    {
        icon: <FaLinkedin />,
        url: "https://www.linkedin.com/in/mahendra-dhangar-175808370/",
        label: "LinkedIn"
    },
    {
        icon: <FaEnvelope />,
        url: "mailto:mkpal6263@gmail.com",
        label: "Email"
    }
    ];

    const handleScrollToTop = () => {
        scroll.scrollToTop({
            duration: 500,
            smooth: true
        });
    };

    return (
        <footer className="relative bg-[#050505] border-t border-white/[0.08] select-none z-10">
            {/* Ambient Background Glow (Gently frames the bottom corner) */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[192px] w-[320px] rounded-3xl bg-white/[0.015] blur-[96px] pointer-events-none -z-10" aria-hidden="true" />

            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 flex flex-col items-center gap-8 relative">
                
                {/* BACK TO TOP FLOATING TRIGGER (Spring-loaded glass bubble) */}
                <motion.button
                    onClick={handleScrollToTop}
                    whileHover={{ y: -4, scale: 1.05, borderColor: "rgba(255, 255, 255, 0.35)" }}
                    whileTap={{ scale: 0.95 }}
                    style={{ translateZ: 0 }}
                    className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl flex items-center justify-center bg-[#0b0b0b]/90 border border-white/[0.08] text-white hover:shadow-[0_0_24px_rgba(255,255,255,0.15)] transition-all duration-300 shadow-xl cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] focus-visible:outline-none"
                    aria-label="Scroll back to top of the page"
                    title="Back to Top"
                >
                    <FaArrowUp className="text-sm" />
                </motion.button>

                {/* LOGO & NAVIGATION ROW */}
                <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 mt-4 border-b border-white/[0.04] pb-8">
                    
                    {/* Logo */}
                    <div className="text-xl font-bold tracking-wide cursor-default">
                        MD<span className="text-white">.</span>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold tracking-wide">
                        {footerNavItems.map((item) => (
                            <Link
                                key={item.id}
                                to={item.id}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="text-zinc-400 hover:text-white cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] rounded-xl px-2"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                </div>

                {/* SOCIAL LINKS & COPYRIGHT ROW */}
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-6">
                    
                    {/* Copyright declaration */}
                    <p className="text-[11px] sm:text-xs text-zinc-500 font-semibold tracking-wide order-2 sm:order-1 text-center sm:text-left select-text">
                        © {currentYear} Mahendra Dhangar. All Rights Reserved.
                    </p>
                    {/* Social networks */}
                    <div className="flex items-center gap-6 order-1 sm:order-2">
                        {socialLinks.map((social, idx) => (
                            <motion.a
                                key={idx}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ scale: 1.15, rotate: 5, color: "#ffffff" }}
                                whileTap={{ scale: 0.95 }}
                                style={{ translateZ: 0 }}
                                className="text-lg text-zinc-500 hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] rounded-xl p-2"
                                aria-label={`Visit my ${social.label} page`}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
