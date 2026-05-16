'use client';

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomeCTA() {
    return (
        <section className="section-padding text-center border-t border-border/50 bg-card/10 relative overflow-hidden">
            <div className="max-w-5xl mx-auto relative z-10 py-6 sm:py-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 text-primary mb-8 sm:mb-12"
                >
                    <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em]">Ready to start?</span>
                </motion.div>

                <motion.h2 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[clamp(1.75rem,8vw,3rem)] md:text-[clamp(5rem,12vw,8rem)] font-black tracking-tighter text-foreground uppercase mb-10 md:mb-24 leading-[1.1] md:leading-[0.9]"
                >
                    Let&apos;s build <br /> <span className="text-shiny">Something Great</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Link 
                        href="/contact"
                        className="group relative inline-flex items-center gap-3 sm:gap-6 px-8 sm:px-32 py-4 sm:py-10 border border-primary text-primary rounded-2xl font-black text-[9px] sm:text-[12px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-700 hover:text-primary-foreground hover:scale-105"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-700 ease-out" />
                        <span className="relative z-10 flex items-center gap-3">
                            Start a Conversation
                        </span>
                    </Link>
                </motion.div>
            </div>
            
            {/* Background Ambient Light - Refined for Performance */}
            <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.15)_0%,transparent_50%)]" />
        </section>
    );
}
