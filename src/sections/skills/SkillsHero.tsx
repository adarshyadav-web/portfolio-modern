'use client';

import { motion } from "framer-motion";
import { Sparkles, Cpu, Layers, Zap } from "lucide-react";
import BackgroundText from "@/components/background-text";

export default function SkillsHero() {
    return (
        <section className="relative pt-40 sm:pt-48 md:pt-64 lg:pt-80 pb-16 sm:pb-24 md:pb-32 lg:pb-48 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-8"
                >
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/5 border border-primary/20 text-primary mb-4"
                    >
                        <Sparkles size={14} className="animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Expertise & Capabilities</span>
                    </motion.div>

                    <h1 className="text-[clamp(2.5rem,12vw,6.5rem)] font-black mb-8 tracking-tighter uppercase text-foreground leading-[0.9]">
                        Technical <br />
                        <span className="text-shiny inline-block py-2">Arsenal</span>
                    </h1>
                    
                    <p className="text-base md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed italic">
                        &quot;Forging high-performance digital solutions with a precision-engineered stack of modern technologies and architectural patterns.&quot;
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 pt-8">
                        {[
                            { icon: Cpu, label: "Core Engineering" },
                            { icon: Layers, label: "Architecture" },
                            { icon: Zap, label: "Optimization" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + idx * 0.1 }}
                                className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-primary/60"
                            >
                                <item.icon size={14} />
                                <span>{item.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
            <BackgroundText />
        </section>
    );
}
