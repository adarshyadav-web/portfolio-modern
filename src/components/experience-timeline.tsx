"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/about";
import { Briefcase } from "lucide-react";
import Link from "next/link";

export default function ExperienceTimeline() {
    return (
        <div className="max-w-5xl mx-auto px-6 relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-primary/40 dark:bg-border/50 -translate-x-1/2" />
            
            <div className="space-y-20 md:space-y-24">
                {aboutData.timeline.map((item, index) => {
                    const timelineId = (item as any).id;
                    const CardContent = (
                        <div className="w-full md:w-[45%]">
                            <motion.div 
                                whileHover={{ y: -10 }}
                                className={`glass-card p-8 md:p-10 border-border/50 hover:border-primary/30 transition-all group ${timelineId ? 'cursor-pointer' : ''}`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6 text-center sm:text-left relative">
                                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 mx-auto sm:mx-0">
                                        <Briefcase size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em]">{item.year}</span>
                                        <h4 className="text-xl font-bold text-foreground tracking-tight leading-tight">{item.title}</h4>
                                    </div>
                                    {timelineId && (
                                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                                <path d="M7 17l10-10M7 7h10v10"/>
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-6 mt-8 pt-8 border-t border-primary/5">
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-[9px] font-black text-primary/40 uppercase tracking-[0.2em]">Project Intensity</span>
                                        <span className="text-[10px] font-black text-primary uppercase">100%</span>
                                    </div>
                                    <div className="w-full bg-primary/10 rounded-full h-1 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "100%" }}
                                            transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                                            viewport={{ once: true }}
                                            className="h-full bg-primary relative"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                                        </motion.div>
                                    </div>
                                    <div className="flex justify-between items-center text-[8px] font-black text-muted-foreground uppercase tracking-widest pt-2">
                                        <span>Initial Concept</span>
                                        <span>Production Ready</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    );

                    return (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 ${
                                index % 2 === 0 ? "md:flex-row-reverse" : ""
                            }`}
                        >
                            {/* Dot */}
                            <div className="absolute left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 z-10 border-4 border-background" />
                            
                            {/* Content Card */}
                            {timelineId ? (
                                <Link href={`/experience#${timelineId}`} className="contents">
                                    {CardContent}
                                </Link>
                            ) : CardContent}
                            
                            {/* Spacer for side balance */}
                            <div className="hidden md:block w-[45%]" />
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
