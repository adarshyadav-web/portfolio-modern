'use client';

import { motion } from "framer-motion";
import AboutCards from "@/components/about-cards";

export default function HomeAbout() {
    return (
        <section className="py-8 sm:py-24 md:py-32 horizontal-padding bg-transparent relative z-10 overflow-hidden border-b border-border/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-14 md:mb-24 px-6 md:px-0">
                    <motion.h2 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[9px] font-black uppercase tracking-[0.4em] text-primary mb-5 md:mb-8"
                    >
                        Strategic Background
                    </motion.h2>
                    <motion.h3 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[clamp(1.5rem,6vw,2.5rem)] md:text-[clamp(4rem,10vw,6rem)] lg:text-[clamp(5rem,12vw,8rem)] font-black tracking-tighter text-foreground uppercase leading-[1.1] md:leading-[0.85]"
                    >
                        Engineering <br /> <span className="text-shiny">High-Performance</span> <br /> Digital Solutions
                    </motion.h3>
                </div>
                
                <div className="max-w-4xl mx-auto mb-20 md:mb-32 text-center px-8 md:px-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-6 md:space-y-8"
                    >
                        <p className="text-base md:text-3xl lg:text-4xl text-muted-foreground leading-relaxed font-medium tracking-tight">
                            Results-driven Software Engineer specialized in architecting scalable, modern, and high-impact web applications.
                        </p>
                        <div className="w-12 h-1 bg-primary/20 mx-auto rounded-full" />
                        <p className="text-xs md:text-lg max-w-2xl mx-auto font-medium opacity-80">
                            With a strong foundation in the MERN stack and hands-on experience in professional internships, I focus on delivering robust backend architectures paired with elegant, precision-engineered frontend interfaces.
                        </p>
                    </motion.div>
                </div>

                <AboutCards />
            </div>
        </section>
    );
}
