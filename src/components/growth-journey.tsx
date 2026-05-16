'use client';

import { motion } from 'framer-motion';
import { Code2, Braces, Rocket, Briefcase } from 'lucide-react';

const steps = [
    {
        title: "The Foundation",
        desc: "Started with HTML/CSS, mastering the art of building structured and responsive static layouts.",
        icon: Code2,
        year: "2022"
    },
    {
        title: "JavaScript & MERN",
        desc: "Deep-dived into JavaScript, React.js, and the Node.js ecosystem to build dynamic full-stack applications.",
        icon: Braces,
        year: "2023"
    },
    {
        title: "Client Success",
        desc: "Transitioned to building real-world projects for clients, focusing on production-grade code and UX.",
        icon: Briefcase,
        year: "2024"
    },
    {
        title: "SaaS Era",
        desc: "Currently architecting scalable SaaS applications with a focus on performance, security, and growth.",
        icon: Rocket,
        year: "2025"
    }
];

export default function GrowthJourney() {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center mb-24">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6"
                    >
                        Skill Evolution
                    </motion.h2>
                    <motion.h3 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-foreground"
                    >
                        Development <span className="text-primary">Growth</span>
                    </motion.h3>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />
                    
                    <div className="space-y-12 md:space-y-0">
                        {steps.map((step, index) => (
                            <motion.div 
                                key={step.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${
                                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                            >
                                {/* Content Side */}
                                <div className="w-full md:w-1/2 flex justify-center">
                                    <div className={`glass-card p-8 md:p-10 border-border/50 max-w-md w-full relative group hover:border-primary/40 transition-all duration-700 ${
                                        index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                                    }`}>
                                        <div className="absolute top-0 right-0 p-6 text-[10px] font-black text-primary/30 uppercase tracking-widest">{step.year}</div>
                                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                                            <step.icon size={22} />
                                        </div>
                                        <h4 className="text-xl font-black uppercase tracking-tight mb-4">{step.title}</h4>
                                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Center Node */}
                                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)] z-10 hidden md:block" />
                                
                                {/* Empty Side */}
                                <div className="hidden md:block md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
