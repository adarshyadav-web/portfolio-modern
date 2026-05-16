'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Shield, Zap, Monitor, Target, CheckCircle2, Globe, Cpu, Play } from 'lucide-react';
import { Project } from '@/data/projects';
import VideoCard from './video-card';

interface FeaturedProjectProps {
    project: Project;
}

export default function FeaturedProject({ project }: FeaturedProjectProps) {
    return (
        <section className="relative py-12 md:py-24 lg:py-32 overflow-hidden bg-[#fafafa] dark:bg-card/5 border-y border-border/50">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
            
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-8 md:gap-16 lg:gap-24 items-center">
                    
                    {/* Visual Side */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="w-full lg:w-1/2 relative group"
                    >
                        {project.videoUrl ? (
                            <VideoCard 
                                videoUrl={project.videoUrl}
                                thumbnail={project.image}
                                title={project.title}
                                className="shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-white dark:border-white/5"
                            />
                        ) : (
                            <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-white dark:border-white/5 bg-white dark:bg-muted/20">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                            </div>
                        )}
                        
                        {/* Status Badge */}
                        <div className="absolute top-4 left-4 md:top-8 md:left-8">
                            <div className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 backdrop-blur-md">
                                <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">Production Live</span>
                            </div>
                        </div>

                        {/* Quick Feature Overlay */}
                        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 flex gap-2 md:gap-3">
                            <div className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white shadow-2xl">
                                <Zap size={14} className="md:w-[18px]" />
                            </div>
                            <div className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white shadow-2xl">
                                <Shield size={14} className="md:w-[18px]" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 space-y-10">
                        <div className="space-y-6">
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-4"
                            >
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Flagship Engineering</span>
                                <div className="w-[1px] h-3 bg-border" />
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Product Archive</span>
                            </motion.div>
                            
                            <motion.h2 
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-[clamp(1.8rem,9vw,3rem)] md:text-[clamp(2.5rem,10vw,4.5rem)] font-black text-foreground tracking-[0.05em] uppercase leading-[1.1] md:leading-[1]"
                            >
                                {project.title}
                            </motion.h2>
                        </div>

                        {/* Interactive Real-Time Showcase - Item 11 */}
                        <div className="p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-white dark:bg-muted/5 border border-border/50 shadow-sm relative overflow-hidden group">
                            <h3 className="text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6 md:mb-8">Real-Time Sync Simulation</h3>
                            <div className="flex justify-between items-center relative">
                                {/* Flow Lines */}
                                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border z-0" />
                                
                                {[
                                    { label: 'Doctor', action: 'Marks Done', icon: Cpu },
                                    { label: 'Queue', action: 'Auto-Shift', icon: Zap },
                                    { label: 'Public', action: 'Live Sync', icon: Globe }
                                ].map((step, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: i * 0.2 }}
                                        className="relative z-10 flex flex-col items-center gap-3"
                                    >
                                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-background border border-border flex items-center justify-center text-primary shadow-xl group-hover:border-primary/40 transition-colors duration-500">
                                            <step.icon size={16} className="md:w-5 md:h-5" />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-foreground">{step.label}</p>
                                            <p className="text-[7px] md:text-[8px] font-bold text-primary animate-pulse">{step.action}</p>
                                        </div>
                                    </motion.div>
                                ))}

                                {/* Animated Data Pulse */}
                                <motion.div 
                                    animate={{ 
                                        left: ["0%", "100%"],
                                        opacity: [0, 1, 0]
                                    }}
                                    transition={{ 
                                        duration: 2, 
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary/20 rounded-full blur-md z-0"
                                />
                            </div>
                        </div>

                        {/* Storytelling Section - Item 17 */}
                        <div className="space-y-3 md:space-y-4">
                            <h4 className="text-[9px] md:text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">The Vision</h4>
                            <p className="text-base md:text-lg text-foreground font-medium leading-relaxed">
                                &quot;Built to solve the critical friction in clinical operations where real-time coordination is often the difference between excellence and chaos.&quot;
                            </p>
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-3 pt-2 md:pt-4">
                            <Link
                                href={`/projects/${project.slug}`}
                                className="group relative inline-flex items-center gap-3 px-6 md:px-10 py-4 md:py-5 border border-primary text-primary rounded-xl md:rounded-2xl font-black text-[9px] md:text-[11px] uppercase tracking-[0.2em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                            >
                                <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                                <span className="relative z-10 flex items-center gap-2">
                                    Read Case Study <ArrowUpRight size={14} className="md:w-4 md:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </span>
                            </Link>
                            
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center gap-3 px-6 md:px-10 py-4 md:py-5 border border-primary text-primary rounded-xl md:rounded-2xl font-black text-[9px] md:text-[11px] uppercase tracking-[0.2em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                            >
                                <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                                <span className="relative z-10 flex items-center gap-2">
                                    Live Experience <Globe size={14} className="md:w-4 md:h-4" />
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Architecture Visualized - Simple Modern Flow */}
                <div className="mt-32 pt-16 border-t border-border/50">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                        <div>
                            <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Architecture</h3>
                            <p className="text-2xl font-black uppercase tracking-tight">Full-Stack Ecosystem Flow</p>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
                            {['Frontend', 'Next.js', 'Express', 'MongoDB', 'Socket.io'].map((step, i) => (
                                <div key={step} className="flex items-center gap-4 md:gap-8">
                                    <div className="px-6 py-3 rounded-xl bg-white dark:bg-muted/10 border border-border/50 text-[10px] font-black uppercase tracking-widest text-foreground shadow-sm">
                                        {step}
                                    </div>
                                    {i < 4 && <ArrowUpRight size={14} className="text-muted-foreground rotate-45 hidden md:block" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
