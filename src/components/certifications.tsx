"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/about";
import { Award } from "lucide-react";

export default function Certifications() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto px-10 sm:px-6 md:px-0">
            {aboutData.certifications.map((cert, index) => (
                <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="bg-card/60 border border-border/50 p-6 sm:p-8 md:p-10 flex flex-col items-center text-center group h-full rounded-2xl transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30"
                >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-[2rem] flex items-center justify-center text-primary mb-6 sm:mb-8 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 transform group-hover:rotate-12">
                        <Award size={24} className="sm:size-[32px]" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
                        {cert.title}
                    </h4>
                    <div className="mt-auto space-y-1">
                        <p className="text-[9px] sm:text-[10px] font-bold tracking-[0.1em] text-primary">
                            {(cert as any).year}
                        </p>
                        <p className="text-[9px] sm:text-[10px] font-medium tracking-[0.1em] text-muted-foreground uppercase">
                            {cert.organization}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
