'use client';

import { motion } from "framer-motion";
import Certifications from "@/components/certifications";

export default function HomeCertifications() {
    return (
        <section className="section-padding bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 md:mb-24 px-6 md:px-0">
                    <motion.h2 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[9px] font-black uppercase tracking-[0.4em] text-primary mb-6 md:mb-8"
                    >
                        Strategic Achievements
                    </motion.h2>
                    <motion.h3 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[clamp(1.75rem,7vw,3rem)] md:text-[clamp(4rem,10vw,6rem)] lg:text-[clamp(5rem,12vw,8rem)] font-black tracking-tighter text-foreground uppercase leading-[1] md:leading-[0.85]"
                    >
                        Professional <br /> <span className="text-shiny">Recognition</span>
                    </motion.h3>
                </div>
                <Certifications />
            </div>
        </section>
    );
}
