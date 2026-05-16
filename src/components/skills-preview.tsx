"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";
import * as SiIcons from "react-icons/si";
import * as FiIcons from "react-icons/fi";
import { Shield, Lock, Layout, Smartphone, Zap, Code, Database, Globe, Layers, Cpu, Cloud, Video, Edit3, Share2, Rocket } from "lucide-react";

interface SkillPreviewProps {
    className?: string;
}

// Helper to render icon based on name
const SkillIcon = ({ name, className }: { name: string; className?: string }) => {
    // Check SiIcons
    if ((SiIcons as any)[name]) {
        const Icon = (SiIcons as any)[name];
        return <Icon className={className} />;
    }
    
    // Fallback/Custom Map for specific names used in data
    const customMap: Record<string, any> = {
        "SiShield": Shield,
        "SiLock": Lock,
        "SiLayout": Layout,
        "SiMobile": Smartphone,
        "SiZap": Zap,
        "SiCode": Code,
        "SiDatabase": Database,
        "SiIntegration": Globe,
        "SiResponsive": Layers,
        "SiGlass": Cpu,
        "SiServer": Cloud,
        "SiVideo": Video,
        "SiContent": Edit3,
        "SiInstagram": Share2,
        "SiRocket": Rocket
    };

    if (customMap[name]) {
        const Icon = customMap[name];
        return <Icon className={className} />;
    }

    return <Code className={className} />; // Default
};

export default function SkillsPreview({ className }: SkillPreviewProps) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className={cn("space-y-24 w-full max-w-7xl mx-auto", className)}
        >
            {skills.map((category, catIdx) => (
                <div key={category.title} className="space-y-12">
                    {/* Category Header */}
                    <div className="relative">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                            <div className="space-y-4 px-6 md:px-0">
                                <div className="flex items-center gap-4">
                                    <span className="w-8 h-px bg-primary/40" />
                                    <h3 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">
                                        Category {catIdx + 1}
                                    </h3>
                                </div>
                                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tight text-foreground">
                                    {category.title}
                                </h2>
                                <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium max-w-2xl leading-relaxed italic opacity-80">
                                    &quot;{category.description}&quot;
                                </p>
                            </div>
                        </div>
                        <div className="h-px w-full bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />
                    </div>
                    
                    {/* Skills Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-10 px-8 sm:px-6 md:px-0">
                        {category.skills.map((skill) => (
                            <motion.div
                                key={skill.name}
                                variants={item}
                                whileHover={{ y: -5 }}
                                className="group relative glass-card p-6 sm:p-8 md:p-10 flex flex-col justify-between min-h-[280px] sm:min-h-[320px] cursor-default overflow-hidden border-primary/5 hover:border-primary/30 transition-all duration-500"
                            >
                                {/* Background Glow */}
                                <div className="absolute -right-20 -top-20 w-40 h-40 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-colors duration-700" />
                                
                                <div className="relative z-10 space-y-8">
                                    <div className="flex justify-between items-start">
                                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-700 transform group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)]">
                                            <SkillIcon name={skill.icon} className="w-5 h-5 sm:w-7 sm:h-7" />
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="text-[9px] font-black text-primary bg-primary/5 border border-primary/10 px-4 py-1.5 rounded-full uppercase tracking-[0.2em] group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                                                {skill.levelLabel}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                                            {skill.name}
                                        </h4>
                                        <div className="flex items-center gap-3 mt-3">
                                            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em]">
                                                Verified Proficiency
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="relative z-10 space-y-5 mt-auto">
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                                            <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.3em]">Mastery Level</span>
                                        </div>
                                        <span className="text-sm font-black text-primary tracking-tighter">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-primary/5 rounded-full h-2.5 overflow-hidden border border-primary/10 relative group-hover:border-primary/30 transition-colors">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            transition={{ duration: 1.8, delay: 0.2, ease: "circOut" }}
                                            viewport={{ once: true }}
                                            className="h-full bg-primary relative shadow-[0_0_20px_rgba(var(--primary-rgb),0.6)]"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                            {/* Glowing Tip */}
                                            <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50 blur-[2px]" />
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </motion.div>
    );
}
