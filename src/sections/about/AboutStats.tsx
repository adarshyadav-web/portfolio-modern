'use client';

import { aboutData } from '@/data/about';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function AboutStats() {
    return (
        <section className="py-8 md:py-24 border-b border-border/50 bg-muted/5">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-10 lg:hidden">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-3">Milestones</h2>
                    <h3 className="text-2xl font-black uppercase tracking-tight">Impact in Numbers</h3>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {aboutData.stats.map((stat) => {
                        const routes: Record<string, string> = {
                            "Internships": "/experience",
                            "Projects": "/projects",
                            "Client Work": "/projects",
                            "Stack": "/skills"
                        };
                        const href = routes[stat.label] || "#";

                        return (
                            <Link href={href} key={stat.label} className="contents">
                                <div className="glass-card p-5 md:p-10 text-center border-border/50 hover:border-primary/40 group transition-all duration-700 h-full relative cursor-pointer overflow-hidden flex flex-col justify-between">
                                    <div className="absolute top-3 right-3 md:top-4 md:right-4 text-primary transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                                        <ArrowUpRight size={14} className="md:w-[18px]" />
                                    </div>

                                    <div className="py-2 md:py-4">
                                        <p className="text-[clamp(1.8rem,9vw,3rem)] md:text-[clamp(3rem,8vw,5rem)] font-black text-primary tracking-tighter mb-2 md:mb-4 transition-transform duration-500 group-hover:scale-110">{stat.value}</p>
                                        <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-foreground mb-1 md:mb-2">{stat.label}</p>
                                        <p className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">{stat.detail}</p>
                                    </div>

                                    <div className="mt-4 md:mt-8 flex items-center justify-center gap-1.5 md:gap-2 text-primary/70 group-hover:text-primary transition-all duration-500">
                                        <span className="text-[7px] md:text-[8px] font-black uppercase tracking-widest">Explore</span>
                                        <ArrowRight size={10} className="md:w-3 group-hover:translate-x-1 transition-transform duration-500" />
                                    </div>

                                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
