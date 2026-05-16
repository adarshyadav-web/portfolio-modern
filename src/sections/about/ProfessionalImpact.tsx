'use client';

import { aboutData } from '@/data/about';
import Link from 'next/link';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function ProfessionalImpact() {
    return (
        <section className="py-8 md:py-32 bg-primary/5 border-y border-primary/10">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Strategic Execution</h2>
                    <h3 className="text-[clamp(2rem,10vw,4.5rem)] md:text-[clamp(4rem,12vw,6.5rem)] font-black uppercase tracking-tighter leading-[0.95] md:leading-[0.85]">Professional <br /> <span className="text-shiny">Impact</span></h3>
                    <p className="text-base md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto mt-8">
                        Delivering high-performance digital solutions that solve complex business challenges with precision and engineering excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {aboutData.clientWorks.map((work: any) => (
                        <Link href="/projects" key={work.name} className="contents">
                            <div
                                className="glass-card p-8 border-border/50 hover:border-primary/40 group transition-all duration-500 bg-card/40 flex flex-col justify-between cursor-pointer relative overflow-hidden h-full"
                            >
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-primary mb-4 opacity-60">{work.category}</h4>
                                    <h5 className="text-lg font-black uppercase tracking-tight mb-3 transition-colors group-hover:text-primary">{work.name}</h5>
                                    <p className="text-[10px] text-muted-foreground font-medium leading-relaxed italic">&quot;{work.impact}&quot;</p>
                                </div>
                                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                                        <Sparkles size={14} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="text-[8px] font-black uppercase tracking-widest text-primary">View Project</div>
                                        <ArrowUpRight size={10} className="text-primary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                                    </div>
                                </div>

                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
