'use client';

import { motion } from 'framer-motion';
import { aboutData } from '@/data/about';
import { Target, Sparkles } from 'lucide-react';

export default function AboutPhilosophy() {
    return (
        <section className="py-8 md:py-32 bg-background">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="p-6 md:p-12 glass-card border-primary/10 space-y-6 md:space-y-10 hover:border-primary/30 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                <Target size={18} className="md:w-5 md:h-5" />
                            </div>
                            <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Philosophy</h2>
                        </div>
                        <h3 className="text-[clamp(1.8rem,8vw,3.5rem)] md:text-[clamp(3.5rem,10vw,4.5rem)] font-black uppercase tracking-tight leading-tight">
                            Scalable <br /> <span className="text-shiny inline-block py-1">Software</span>
                        </h3>
                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium">
                            {aboutData.philosophy}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="p-6 md:p-12 glass-card border-primary/10 space-y-6 md:space-y-10 hover:border-primary/30 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                <Sparkles size={18} className="md:w-5 md:h-5" />
                            </div>
                            <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Passion</h2>
                        </div>
                        <h3 className="text-[clamp(1.8rem,8vw,3.5rem)] md:text-[clamp(3.5rem,10vw,4.5rem)] font-black uppercase tracking-tight leading-tight">
                            Creating <br /> <span className="text-shiny inline-block py-1">Meaning</span>
                        </h3>
                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium">
                            {aboutData.whyILoveDev}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
