'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function InternshipCTA() {
    return (
        <section className="py-8 md:py-32 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="glass-card p-10 md:p-24 border-primary/20 flex flex-col items-center text-center gap-10 md:gap-16 bg-gradient-to-br from-primary/5 via-transparent to-transparent">
                    <div className="max-w-3xl">
                        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Career Deep-Dive</h2>
                        <h3 className="text-[clamp(2rem,10vw,3.5rem)] md:text-[clamp(4rem,12vw,6.5rem)] font-black uppercase tracking-tighter mb-8 leading-[0.95] md:leading-[0.85]">Strategic <br /> <span className="text-shiny">Professional Journey</span></h3>
                        <p className="text-base md:text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto">
                            Explore the technical milestones, core contributions, and verified achievements from my roles at industry-leading organizations.
                        </p>
                    </div>
                    <Link
                        href="/experience"
                        className="group relative inline-flex items-center gap-4 md:gap-6 px-10 md:px-24 py-5 md:py-8 border border-primary text-primary rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] md:text-[11px] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 flex items-center gap-3">
                            View Full Trajectory
                            <ArrowUpRight size={16} className="md:w-5 md:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
