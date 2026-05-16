'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SkillsCTA() {
    return (
        <section className="mt-[60px] pt-[60px] border-t border-primary/10 text-center relative">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-10 md:space-y-16"
            >
                <div className="space-y-6">
                    <h2 className="text-[clamp(2rem,10vw,4.5rem)] font-black uppercase tracking-tighter text-foreground leading-[0.9]">
                        Ready to <br /> <span className="text-shiny">Collaborate?</span>
                    </h2>
                    <p className="text-muted-foreground font-medium max-w-xl mx-auto">
                        My technical stack is constantly evolving. Let&apos;s build something exceptional together using the latest industry standards.
                    </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-6 pb-20">
                    <Link 
                        href="/projects"
                        className="group relative inline-flex items-center gap-4 px-12 py-6 border border-primary text-primary rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground hover:scale-105"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 flex items-center gap-3">
                            Browse Projects <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
                        </span>
                    </Link>

                    <Link 
                        href="/contact"
                        className="group relative inline-flex items-center gap-4 px-12 py-6 bg-primary/5 border border-primary/10 text-foreground rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:bg-primary/10 hover:border-primary/30"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            Start A Conversation
                        </span>
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
