'use client';

import { motion } from 'framer-motion';
import { aboutData } from '@/data/about';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import CodeVisual from '@/components/code-visual';
import BackgroundText from '@/components/background-text';

export default function AboutHero() {
    return (
        <section className="relative pt-80 sm:pt-36 md:pt-48 lg:pt-56 pb-16 sm:pb-24 md:pb-32 lg:pb-48 overflow-hidden border-b border-border/50">
            <div className="container-standard relative z-10">
                <div className="flex flex-col items-center text-center max-w-5xl mx-auto mb-12 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/5 border border-primary/20 text-primary mt-32 sm:mt-0 mb-10"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Active Engineering</span>
                    </motion.div>

                    <h1 className="text-[clamp(2rem,10vw,3.5rem)] md:text-[clamp(4.5rem,12vw,7rem)] lg:text-[clamp(6rem,15vw,9rem)] font-black mb-10 md:mb-12 tracking-tighter leading-[1] md:leading-[0.85] uppercase text-foreground">
                        Architecting <br />
                        <span className="text-shiny">Digital Bridges</span>
                    </h1>
                    <p className="text-lg md:text-3xl text-muted-foreground font-medium leading-tight max-w-3xl italic opacity-80 px-4 md:px-0">
                        &quot;{aboutData.intro}&quot;
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-20 md:mb-32">
                    <Link
                        href="/contact"
                        className="group relative inline-flex items-center gap-4 px-8 md:px-24 py-5 md:py-8 border border-primary text-primary rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 flex items-center gap-3">
                            Collaborate <ArrowRight size={16} className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-500" />
                        </span>
                    </Link>

                    <a
                        href="/resume.jpg"
                        download
                        className="group relative inline-flex items-center gap-4 px-8 md:px-24 py-5 md:py-8 border border-primary text-primary rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 flex items-center gap-3">
                            Resume <Download size={16} className="md:w-5 md:h-5" />
                        </span>
                    </a>
                </div>
            </div>
            <BackgroundText />
        </section>
    );
}
