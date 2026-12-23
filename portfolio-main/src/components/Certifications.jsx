import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

function Certifications() {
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

    const itemVariants = {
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

    const certs = [
    {
        title: "AWS Academy Cloud Foundations",
        issuer: "AWS Academy",
        credential: "Graduate Certificate",
        description:
            "Successfully completed the AWS Academy Cloud Foundations program, gaining knowledge of AWS services, cloud concepts, security, and architecture.",
        glow: "rgba(255,255,255,0.05)"
    },
    {
        title: "Delta Full Stack Web Development",
        issuer: "Apna College",
        credential: "Course Completion",
        description:
            "Completed the Delta Full Stack Web Development course with hands-on experience in the MERN Stack, HTML, CSS, JavaScript, and Tailwind CSS through real-world projects.",
        glow: "rgba(255,255,255,0.05)"
    },
    {
        title: "Introduction to Cybersecurity",
        issuer: "Cisco Networking Academy",
        credential: "Certificate",
        description:
            "Learned cybersecurity fundamentals, cyber threats, online safety, and best practices for protecting systems, networks, and data.",
        glow: "rgba(255,255,255,0.05)"
    },
    {
        title: "Introduction to Generative AI Studio",
        issuer: "Google",
        credential: "Certificate",
        description:
            "Gained a strong understanding of Generative AI concepts, AI tools, and their real-world applications.",
        glow: "rgba(255,255,255,0.05)"
    }

    ];

    return (
        <section 
            id="certifications" 
            className="relative w-full bg-[#050505] overflow-hidden flex items-center justify-center py-16 sm:py-24 select-none"
        >
            <div className="absolute top-[20%] left-[-10%] h-[352px] w-[352px] rounded-3xl bg-white/[0.005] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />
            <div className="absolute bottom-[20%] right-[-10%] h-[352px] w-[352px] rounded-3xl bg-white/[0.005] blur-[128px] pointer-events-none -z-10" aria-hidden="true" />

            <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8">
                <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-zinc-400 text-xs font-semibold tracking-wide mb-4 backdrop-blur-md">
                        CERTIFICATIONS
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4 font-sans antialiased subpixel-antialiased">
                        Professional <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-black">Certifications</span>
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm max-w-md">
                        Professional certifications showcasing my expertise in Full Stack Development, Cloud, Cybersecurity, and Generative AI.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                >
                    {certs.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{
                                y: -6,
                                scale: 1.015,
                                borderColor: "rgba(255, 255, 255, 0.25)",
                                boxShadow: `0 20px 32px -16px ${item.glow}, inset 0 1px 2px rgba(255, 255, 255, 0.1)`,
                            }}
                            transition={{ type: "spring", stiffness: 100, damping: 15 }}
                            style={{ translateZ: 0 }}
                            className="relative group overflow-hidden rounded-xl border border-white/[0.05] border-t-white/[0.12] bg-white/[0.015] backdrop-blur-3xl p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),_0_8px_16px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                            tabIndex="0"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.03] border border-white/[0.08] transition-transform duration-300 group-hover:scale-105">
                                    <FaCertificate className="text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-base font-bold text-white group-hover:text-white truncate">
                                        {item.title}
                                    </h3>
                                    <p className="text-zinc-400 text-xs font-semibold uppercase mt-1">
                                        {item.issuer} • {item.credential}
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-500 group-hover:text-zinc-400 leading-relaxed transition-colors duration-300">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default Certifications;
