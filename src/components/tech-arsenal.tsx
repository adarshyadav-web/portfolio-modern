'use client';

import { motion } from 'framer-motion';
import { techBadges } from '@/data/skills';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TechArsenalProps {
    showTitle?: boolean;
    showFooterLink?: boolean;
    className?: string;
}

export default function TechArsenal({ 
    showTitle = true, 
    showFooterLink = true,
    className 
}: TechArsenalProps) {
    return (
        <section className={cn("py-16 md:py-32", className)}>
            <div className="container mx-auto px-6 max-w-7xl">
                {showTitle && (
                    <div className="text-center mb-16 md:mb-24">
                        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Execution</h2>
                        <h3 className="text-[clamp(1.8rem,9vw,3.5rem)] md:text-[clamp(4rem,10vw,6rem)] font-black uppercase tracking-tight italic">
                            The Core <span className="text-shiny">Arsenal</span>
                        </h3>
                    </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {techBadges.map((tech) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative p-6 rounded-2xl bg-card/40 border border-border/50 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 flex flex-col gap-6"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-2xl group-hover:rotate-12 transition-transform duration-500">{tech.icon}</span>
                                <span className="text-[9px] font-black text-primary uppercase tracking-widest">{tech.level}%</span>
                            </div>
                            
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground group-hover:text-primary transition-colors">{tech.name}</span>
                                <div className="mt-3 w-full bg-primary/10 rounded-full h-1 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${tech.level}%` }}
                                        transition={{ duration: 1.5, ease: "circOut" }}
                                        viewport={{ once: true }}
                                        className="h-full bg-primary relative"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                                    </motion.div>
                                </div>
                            </div>

                            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                        </motion.div>
                    ))}
                </div>

                {showFooterLink && (
                    <div className="mt-16 text-center">
                        <Link href="/skills" className="group inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition-colors">
                            Explore Full Stack <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
