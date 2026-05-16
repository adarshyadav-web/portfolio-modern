"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/about";
import InternshipDetailsCard from "@/components/internship-details-card";
import BackgroundText from "@/components/background-text";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function ExperiencePage() {
    // We added internships to aboutData in the previous step
    const internships = (aboutData as any).internships || [];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <section className="relative pt-32 sm:pt-48 md:pt-64 pb-16 sm:pb-24 md:pb-32 overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Link 
                            href="/about"
                            className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-12 hover:gap-4 transition-all group"
                        >
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Journey
                        </Link>
                        
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-[1px] bg-primary" />
                            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px]">
                                Professional Milestones
                            </span>
                        </div>
                        
                        <h1 className="text-[clamp(1.8rem,12vw,6rem)] md:text-[clamp(6rem,15vw,9rem)] font-black mb-12 tracking-tighter leading-[0.8] uppercase text-foreground">
                            Internship <br />
                            <span className="text-shiny">Experience</span>
                        </h1>
                        
                        <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed max-w-3xl">
                            A detailed record of my professional growth, technical contributions, and verified achievements throughout my internship journey.
                        </p>
                    </motion.div>
                </div>
                
                <BackgroundText />
            </section>

            {/* Internships List */}
            <section className="pb-16 sm:pb-24 md:pb-32 lg:pb-64">
                <div className="container mx-auto px-6 max-w-7xl space-y-32">
                    {internships.map((internship: any, index: number) => (
                        <InternshipDetailsCard 
                            key={index}
                            index={index}
                            {...internship}
                        />
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 sm:py-24 md:py-32 lg:py-64 text-center relative overflow-hidden border-t border-border/50 bg-card/10">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8">
                            <Sparkles size={16} className="animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Growth Mindset</span>
                        </div>
                        <h2 className="text-[clamp(1.8rem,10vw,5rem)] md:text-[clamp(5rem,12vw,7rem)] font-black uppercase tracking-tighter text-foreground leading-none">
                            Ready for the <br /> <span className="text-primary">Next Challenge?</span>
                        </h2>
                        <Link
                            href="/contact"
                            className="group relative inline-block px-12 md:px-24 py-8 border border-primary text-primary rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                        >
                            <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            <span className="relative z-10">Let&apos;s Collaborate</span>
                        </Link>
                    </motion.div>
                </div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            </section>
        </div>
    );
}
