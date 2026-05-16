'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function FinalCTA() {
    return (
        <section className="py-24 md:py-48 text-center relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="space-y-12 md:space-y-16">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary">
                        <Sparkles size={16} className="animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Let&apos;s Build Something Great</span>
                    </div>

                    <h2 className="text-[clamp(1.8rem,9vw,3rem)] md:text-[clamp(4rem,12vw,6.5rem)] font-black uppercase tracking-tight text-foreground leading-[1.1] md:leading-[0.85]">
                        Building <span className="text-shiny inline-block py-1">Impactful</span> <br />
                        Products
                    </h2>

                    <div className="flex flex-wrap justify-center gap-6 mt-8 md:mt-12">
                        <Link
                            href="/contact"
                            className="group relative inline-block px-8 md:px-24 py-5 md:py-8 border border-primary text-primary rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground hover:scale-105"
                        >
                            <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            <span className="relative z-10 flex items-center gap-4">
                                Start Collaboration <ArrowRight size={18} />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
