"use client";

import { motion } from "framer-motion";
import { Download, FileText, ExternalLink, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function ResumePreview() {
    return (
        <div className="py-32">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                    {/* Left: Info */}
                    <div className="lg:col-span-5 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary">
                                <FileText size={16} />
                                <span className="text-[10px] font-black uppercase tracking-widest">Professional Curriculum Vitae</span>
                            </div>
                            
                            <h2 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter uppercase leading-none">
                                My Journey <br />
                                <span className="text-primary">On Paper</span>
                            </h2>
                            
                            <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                                This document is a comprehensive narrative of my technical growth and professional evolution. From mastering the nuances of the MERN stack to architecting high-performance digital solutions, it captures the milestones of my journey as a developer dedicated to excellence and innovation.
                            </p>

                            <div className="space-y-4 pt-4">
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Core Competencies & Highlights</h4>
                                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-4">
                                    {[
                                        "Advanced MERN stack architecture and system design",
                                        "Enterprise-grade API security with JWT & OAuth 2.0",
                                        "High-fidelity UI development with Next.js & Framer Motion",
                                        "Scalable database management with MongoDB & MySQL",
                                        "Cloud-native deployment and AWS infrastructure management",
                                        "Performance optimization and cross-browser compatibility",
                                        "Agile methodologies and collaborative team leadership",
                                        "Clean code practices and robust unit testing patterns"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm font-medium text-muted-foreground group/item">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-6 rounded-2xl bg-card/50 border border-border/50 space-y-2">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Format</h4>
                                    <p className="font-bold">High-Res JPG/PDF</p>
                                </div>
                                <div className="p-6 rounded-2xl bg-card/50 border border-border/50 space-y-2">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Last Updated</h4>
                                    <p className="font-bold">May 2026</p>
                                </div>
                            </div>

                            <a 
                                href="/resume.jpg" 
                                download="Adarsh_Kumar_Yadav_Resume.jpg"
                                className="group/btn relative w-full flex items-center justify-center gap-4 px-8 py-6 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-[0.3em] text-xs overflow-hidden transition-all duration-500 shadow-2xl hover:shadow-primary/20"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    Download Full Copy
                                    <Download size={18} className="group-hover/btn:translate-y-1 transition-transform duration-500" />
                                </span>
                            </a>
                            
                            <div className="flex items-center gap-2 justify-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                <ShieldCheck size={14} className="text-primary" />
                                Verified & Virus Free
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Visual Preview */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7 relative group"
                    >
                        <div className="relative aspect-[1/1.5] max-w-[600px] mx-auto rounded-3xl overflow-hidden border border-border/50 shadow-[0_0_100px_rgba(var(--primary-rgb),0.1)] bg-white/5 backdrop-blur-xl">
                            <Image
                                src="/resume.jpg"
                                alt="Adarsh Kumar Yadav Resume Preview"
                                fill
                                className="object-contain p-2 md:p-4 grayscale-[50%] hover:grayscale-0 transition-all duration-700"
                            />
                            
                            {/* Overlay info */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-12">
                                <div className="text-center space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Click to view full image</p>
                                    <a 
                                        href="/resume.jpg" 
                                        target="_blank"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-black uppercase tracking-widest text-[10px] hover:scale-110 transition-transform"
                                    >
                                        View Fullscreen <ExternalLink size={14} />
                                    </a>
                                </div>
                            </div>
                        </div>
                        
                        {/* Decorative Background Elements */}
                        <div className="absolute -z-10 -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
                        <div className="absolute -z-10 -bottom-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
