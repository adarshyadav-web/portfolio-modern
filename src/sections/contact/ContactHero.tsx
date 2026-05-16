'use client';

import { motion } from "framer-motion";
import BackgroundText from "@/components/background-text";

export default function ContactHero() {
    return (
        <section className="relative pt-32 sm:pt-40 md:pt-48 pb-12 sm:pb-20 md:pb-28 overflow-hidden">
            <BackgroundText />
            <div className="container-standard">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/5 border border-primary/20 text-primary mb-6"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        <span className="text-[9px] font-black uppercase tracking-[0.4em]">Strategic Collaboration</span>
                    </motion.div>
                    
                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter uppercase text-foreground leading-[0.95] md:leading-[0.85]">
                        Let&apos;s <br /> <span className="text-shiny">Collaborate</span>
                    </h1>
                    <p className="text-base md:text-xl text-muted-foreground max-w-xl mx-auto font-medium leading-relaxed italic opacity-80">
                        &quot;Transforming visionary concepts into high-performance digital reality.&quot;
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
