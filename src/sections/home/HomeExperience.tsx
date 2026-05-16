'use client';

import { motion } from "framer-motion";
import ExperienceTimeline from "@/components/experience-timeline";

export default function HomeExperience() {
    return (
        <section className="section-padding bg-background border-b border-border/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 md:mb-24">
                    <motion.h2 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8"
                    >
                        Professional Journey
                    </motion.h2>
                    <motion.h3 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[clamp(2rem,8vw,3.5rem)] md:text-[clamp(4rem,10vw,6rem)] lg:text-[clamp(5rem,12vw,8rem)] font-black tracking-tighter text-foreground uppercase leading-[0.95] md:leading-[0.85]"
                    >
                        Career <br /> <span className="text-shiny">Trajectory</span>
                    </motion.h3>
                </div>
                <ExperienceTimeline />
            </div>
        </section>
    );
}
