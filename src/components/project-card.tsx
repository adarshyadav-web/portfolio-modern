'use client';

import { useState, useRef } from 'react';
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, ExternalLink } from "lucide-react";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
    project: Project;
    className?: string;
}

export default function ProjectCard({
    project,
    className,
}: ProjectCardProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            viewport={{ once: true }}
            className={cn(
                "group relative bg-white dark:bg-card/20 backdrop-blur-3xl border border-border/50 p-3.5 sm:p-5 md:p-6 transition-all duration-700 hover:border-primary/40 rounded-[1rem] md:rounded-[1.8rem] overflow-hidden h-full flex flex-col hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]",
                className
            )}
        >
            {/* Mouse Tracking Glow - Item 2 */}
            <div 
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--primary-rgb), 0.05), transparent 40%)`,
                }}
            />

            <div className="relative z-10 flex flex-col h-full">
                {/* Image & Overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden mb-4 md:mb-6 rounded-[0.8rem] md:rounded-[1.2rem] border border-border/10 bg-muted/20">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-5 left-5 z-20">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-xl border border-white/10 text-[9px] font-black uppercase tracking-widest text-foreground shadow-2xl">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            Live Project
                        </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Content Header */}
                <div className="flex justify-between items-start mb-2 md:mb-4">
                    <div className="flex flex-col gap-1 md:gap-2">
                        <div className="flex items-center gap-2 md:gap-3">
                            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-primary/80">{project.category}</span>
                            {project.performance && (
                                <motion.div 
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="px-1.5 py-0.5 rounded-md bg-green-500/10 text-green-500 text-[7px] sm:text-[8px] font-black uppercase tracking-widest border border-green-500/20"
                                >
                                    {project.performance[0].value}
                                </motion.div>
                            )}
                            <div className="w-1 h-1 rounded-full bg-border" />
                            <span className="text-[9px] sm:text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Case Study</span>
                        </div>
                        <h3 className="text-base sm:text-lg md:text-2xl font-black text-foreground tracking-tighter uppercase group-hover:text-primary transition-colors duration-500 leading-tight md:leading-[1.1]">
                            {project.title}
                        </h3>
                    </div>
                </div>

                <p className="text-muted-foreground font-medium leading-relaxed mb-4 md:mb-6 line-clamp-2 text-[9px] sm:text-[10px] md:text-sm">
                    {project.description}
                </p>

                {/* Performance Mini Cards - Item 3 */}
                <div className="flex gap-2 md:gap-2.5 mb-4 md:mb-6 overflow-x-auto no-scrollbar pb-1">
                    {project.performance?.slice(0, 2).map((perf, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex-shrink-0 px-3 py-2 rounded-xl bg-muted/20 border border-border/50 text-center hover:border-primary/30 transition-colors"
                        >
                            <p className="text-[7px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">{perf.label}</p>
                            <p className="text-[10px] font-black text-primary">{perf.value}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Tech Stack - Refined Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6 md:mb-8">
                    {project.technologies.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 bg-muted/40 dark:bg-white/5 text-foreground text-[8px] font-bold tracking-widest rounded-full border border-border/50 hover:border-primary/40 hover:bg-primary/5 transition-all duration-500 cursor-default"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Actions Footer */}
                <div className="mt-auto pt-3 md:pt-8 border-t border-border/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all duration-300"
                        >
                            <div className="p-2 rounded-lg bg-muted/30 group-hover/link:bg-primary/10 group-hover/link:text-primary transition-colors">
                                <GitBranch size={14} />
                            </div>
                            <span>Code</span>
                        </a>
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-all duration-300"
                        >
                            <div className="p-2 rounded-lg bg-muted/30 group-hover/link:bg-primary/10 group-hover/link:text-primary transition-colors">
                                <ExternalLink size={14} />
                            </div>
                            <span>Live</span>
                        </a>
                    </div>

                    <Link
                        href={`/projects/${project.slug}`}
                        className="group/btn relative flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 border border-primary text-primary rounded-lg md:rounded-xl overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 text-[8px] md:text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5">
                            Case Study <ArrowUpRight size={10} className="md:w-[12px] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </span>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
