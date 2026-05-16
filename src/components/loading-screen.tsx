"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time or wait for window load
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    key="loading"
                    initial={{ opacity: 1 }}
                    exit={{ 
                        opacity: 0,
                        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
                >
                    <div className="relative overflow-hidden px-10 py-5">
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                            className="flex items-center gap-4"
                        >
                            <span className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-foreground">
                                Adarsh
                            </span>
                            <span className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-primary">
                                .dev
                            </span>
                        </motion.div>
                        
                        {/* Decorative line */}
                        <motion.div 
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.5, duration: 1, ease: [0.76, 0, 0.24, 1] }}
                            className="absolute bottom-0 left-0 w-full h-[2px] bg-primary origin-left"
                        />
                    </div>
                    
                    {/* Background noise/texture or ambient light */}
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.05)_0%,transparent_70%)]" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
