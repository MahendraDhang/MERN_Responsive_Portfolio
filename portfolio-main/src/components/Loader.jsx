import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

function Loader({ onComplete }) {
    const shouldReduceMotion = useReducedMotion();
    const [progress, setProgress] = useState(0);
    const [showGlow, setShowGlow] = useState(false);

    useEffect(() => {
        // Animation timeline parameters
        // The loader runs inside the 1200ms window, leaving 200-300ms for glow and exit transition.
        const startTime = Date.now();
        const duration = shouldReduceMotion ? 200 : 1000;

        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const percentage = Math.min(1, elapsed / duration);
            setProgress(percentage);

            if (percentage >= 1) {
                clearInterval(timer);
                // Trigger soft glow backing
                setShowGlow(true);
                // Fade out transition trigger
                setTimeout(() => {
                    onComplete();
                }, 300);
            }
        }, 16);

        return () => clearInterval(timer);
    }, [onComplete, shouldReduceMotion]);

    return (
        <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ 
                opacity: 0, 
                scale: shouldReduceMotion ? 1 : 0.98,
                transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } 
            }}
            className="fixed inset-0 bg-[#050505] z-[100] flex flex-col items-center justify-center select-none"
        >
            <div className="flex flex-col items-center gap-6">
                
                {/* Logo Frame */}
                <div className="relative">
                    {/* Soft Elegant White Glow Backing */}
                    <AnimatePresence>
                        {showGlow && !shouldReduceMotion && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 0.12, scale: 1.15 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="absolute -inset-8 bg-white rounded-xl blur-2xl -z-10"
                                aria-hidden="true"
                            />
                        )}
                    </AnimatePresence>
                    
                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="text-2xl font-bold tracking-wide text-white"
                    >
                        MD<span className="text-white">.</span>
                    </motion.div>
                </div>

                {/* Subtext */}
                <motion.span
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.4 }}
                    className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase"
                >
                    Loading Portfolio...
                </motion.span>

                {/* Loading Line Progress Tracker */}
                <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    className="w-[220px] h-[2px] bg-white/[0.08] rounded-xl overflow-hidden relative"
                >
                    <motion.div
                        className="h-full bg-white rounded-xl"
                        style={{ width: `${progress * 100}%` }}
                        transition={{ ease: "easeInOut" }}
                    />
                </motion.div>
            </div>
        </motion.div>
    );
}

export default Loader;
