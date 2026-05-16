'use client';

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/project-card";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function HomeProjects() {
    const featuredProjects = projects.filter(p => p.featured);

    return (
        <section className="section-padding bg-card/10 border-b border-border/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 md:mb-24 px-6 md:px-0">
                    <motion.h2 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[9px] font-black uppercase tracking-[0.4em] text-primary mb-6 md:mb-8"
                    >
                        Selected Portfolio
                    </motion.h2>
                    <motion.h3 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-[clamp(1.75rem,7vw,3rem)] md:text-[clamp(4rem,10vw,6rem)] lg:text-[clamp(5rem,12vw,8rem)] font-black tracking-tighter text-foreground uppercase leading-[1] md:leading-[0.85]"
                    >
                        Digital <br /> <span className="text-shiny">Showcase</span>
                    </motion.h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 px-10 sm:px-6 md:px-0">
                    {featuredProjects.map((project) => (
                        <ProjectCard 
                            key={project.slug} 
                            project={project} 
                        />
                    ))}
                </div>

                <div className="mt-12 md:mt-24 text-center">
                    <Link
                        href="/projects"
                        className="group relative inline-flex items-center gap-4 md:gap-6 px-8 md:px-24 py-5 md:py-8 border border-primary text-primary rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] md:text-[11px] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 flex items-center gap-3">
                            View All Creations
                            <ArrowUpRight size={16} className="md:w-5 md:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
