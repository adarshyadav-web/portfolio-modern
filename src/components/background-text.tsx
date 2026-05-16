"use client";

import { motion } from "framer-motion";

export default function BackgroundText() {
    return (
        <div className="absolute inset-0 pointer-events-none select-none z-0 flex items-center justify-center p-12 md:p-24 lg:p-32 mt-20 md:mt-32">
            <motion.span 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-[20vw] font-black text-foreground/[0.07] dark:text-foreground/[0.02] leading-relaxed whitespace-nowrap uppercase tracking-[0.05em] block"
            >
                ADARSH
            </motion.span>
        </div>
    );
}
