'use client';

import { motion } from 'framer-motion';
import BackgroundText from '@/components/background-text';

export default function ProjectsHero() {
    return (
        <section className="relative pt-40 sm:pt-48 md:pt-60 lg:pt-72 pb-16 sm:pb-24 md:pb-32 overflow-hidden">
            <BackgroundText />
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary font-black uppercase tracking-[0.4em] text-[10px] md:text-xs mb-8"
                    >
                        Strategic Portfolio
                    </motion.p>
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[clamp(1.8rem,12vw,6rem)] md:text-[clamp(6rem,15vw,9rem)] font-black mb-10 tracking-tighter uppercase text-foreground leading-[0.9] md:leading-[0.8]"
                    >
                        Selected <br /> <span className="text-shiny">Works</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-3xl text-muted-foreground font-medium leading-tight tracking-tight max-w-2xl mx-auto"
                    >
                        A curated collection of production-grade applications and architectural case studies.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
