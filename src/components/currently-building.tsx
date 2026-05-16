'use client';

import { motion } from 'framer-motion';
import { Rocket, Hammer, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CurrentlyBuilding() {
    return (
        <section className="section-vertical-padding relative overflow-hidden bg-primary/5 border-y border-primary/10">
            <div className="container-standard relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    <div className="max-w-2xl">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8"
                        >
                            <Rocket size={14} className="animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">In Development</span>
                        </motion.div>
                        
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tight text-foreground mb-8 leading-[1.2] md:leading-[1.1] transform-gpu"
                        >
                            Currently <span className="text-primary">Building</span> <br /> 
                            The Future of <span className="text-shiny inline-block py-1">SaaS</span>
                        </motion.h2>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-muted-foreground font-medium leading-relaxed mb-12"
                        >
                            Working on a high-throughput, premium Appointment Scheduler designed for high-end Clinics & Salons. Focusing on real-time availability, complex slot-allocation, and a buttery-smooth UX.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Link 
                                href="/projects/saas-scheduler"
                                className="group flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-primary hover:text-foreground transition-colors duration-500"
                            >
                                View Early Access <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative group w-full lg:w-1/3"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                        <div className="relative glass-card p-10 border-primary/30 shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform duration-700">
                            <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-10 group-hover:rotate-12 transition-transform duration-500">
                                <Hammer size={32} />
                            </div>
                            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Schedular v1.0</h3>
                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-black mb-10">MERN Stack • Next.js • WebSockets</p>
                            
                            <div className="space-y-4">
                                <div className="h-1 w-full bg-muted/30 rounded-full overflow-hidden">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '75%' }}
                                        transition={{ duration: 2, ease: "easeOut" }}
                                        className="h-full bg-primary"
                                    />
                                </div>
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-primary/60">
                                    <span>Progress</span>
                                    <span>75%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            
            {/* Background Ambient Text */}
            <div className="absolute -bottom-10 -right-10 text-[20rem] font-black text-primary/[0.03] pointer-events-none select-none uppercase tracking-tighter">
                SaaS
            </div>
        </section>
    );
}
