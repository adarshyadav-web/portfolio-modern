'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Terminal, Code2, Cpu, Globe, 
    Briefcase, Sparkles, Layout, Search, 
    Zap, Database, Flower2, Calendar, 
    Users, Home, MapPin, Activity, ShieldCheck
} from 'lucide-react';

const projects = [
    {
        name: "SaaS Scheduler",
        filename: "scheduler.tsx",
        code: [
            "const app = new Scheduler();",
            "app.on('booking', (res) => {",
            "  notifyStaff(res.date);",
            "  syncCalendar(res.id);",
            "});",
            "app.launch();"
        ],
        ui: (
            <div className="p-6 space-y-4">
                <div className="flex items-center justify-between mb-6">
                    <div className="h-8 w-32 bg-primary/20 rounded-lg animate-pulse" />
                    <div className="flex gap-2">
                        <div className="h-8 w-8 bg-muted/20 rounded-lg" />
                        <div className="h-8 w-8 bg-muted/20 rounded-lg" />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    {[Calendar, Users, Zap].map((Icon, i) => (
                        <div key={i} className="bg-muted/10 p-4 rounded-2xl border border-border/5 flex flex-col items-center gap-2">
                            <Icon className="text-primary" size={20} />
                            <div className="h-2 w-12 bg-foreground/10 rounded" />
                        </div>
                    ))}
                </div>
                <div className="space-y-3 pt-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex gap-4 items-center bg-foreground/5 p-3 rounded-xl border border-border/5">
                            <div className="w-10 h-10 rounded-lg bg-primary/10" />
                            <div className="flex-1 space-y-2">
                                <div className="h-2 w-24 bg-foreground/20 rounded" />
                                <div className="h-2 w-16 bg-foreground/10 rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    },
    {
        name: "EstatePro Realty",
        filename: "listings.api.ts",
        code: [
            "const searchProperties = async (query) => {",
            "  const results = await Property.find({",
            "    type: 'luxury',",
            "    location: query.city",
            "  });",
            "  return results.formatForMap();",
            "};"
        ],
        ui: (
            <div className="p-6 space-y-6">
                <div className="h-10 bg-foreground/5 rounded-xl border border-border/10 flex items-center px-4 gap-3">
                    <Search size={14} className="text-foreground/20" />
                    <div className="h-2 w-32 bg-foreground/10 rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="space-y-3">
                            <div className="aspect-[4/3] bg-muted/10 rounded-2xl border border-border/10 flex items-center justify-center">
                                <Home className="text-primary/20" size={32} />
                            </div>
                            <div className="space-y-2 px-1">
                                <div className="h-3 w-20 bg-foreground/20 rounded" />
                                <div className="h-2 w-12 bg-foreground/10 rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    },
    {
        name: "Yogakshiva Studio",
        filename: "zen_ui.css",
        code: [
            ".zen-layer {",
            "  background: var(--morning-mist);",
            "  backdrop-filter: blur(40px);",
            "  animation: flow 20s infinite;",
            "  opacity: 0.85;",
            "}"
        ],
        ui: (
            <div className="p-0 h-full relative overflow-hidden bg-primary/5">
                <div className="relative h-full flex flex-col items-center justify-center text-center p-8 space-y-6">
                    <Flower2 className="text-primary animate-spin-slow" size={48} />
                    <div className="space-y-3">
                        <div className="h-6 w-48 bg-primary/20 rounded-full mx-auto" />
                        <div className="h-3 w-64 bg-foreground/5 rounded-full mx-auto" />
                    </div>
                </div>
            </div>
        )
    },
    {
        name: "MedPulse Health",
        filename: "records.controller.ts",
        code: [
            "const getPatientHistory = async (id) => {",
            "  const records = await db.query(",
            "    'SELECT * FROM medical_history WHERE id = $1',",
            "    [id]",
            "  );",
            "  return encrypt(records);",
            "};"
        ],
        ui: (
            <div className="p-6 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/20">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Activity className="text-primary" size={24} />
                    </div>
                    <div className="space-y-2">
                        <div className="h-3 w-32 bg-primary/20 rounded" />
                        <div className="h-2 w-20 bg-primary/10 rounded" />
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="p-3 bg-foreground/5 rounded-xl border border-border/5 flex items-center justify-between">
                            <div className="h-2 w-32 bg-foreground/20 rounded" />
                            <ShieldCheck className="text-primary/40" size={14} />
                        </div>
                    ))}
                </div>
            </div>
        )
    },
    {
        name: "Job Board Platform",
        filename: "job_query.ts",
        code: [
            "const results = await db.jobs.find({",
            "  status: 'active',",
            "  match: user.profile,",
            "  location: 'remote'",
            "}).limit(10);",
            "return results.rank();"
        ],
        ui: (
            <div className="p-6 space-y-4">
                <div className="flex gap-2 mb-6">
                    <div className="flex-1 h-10 bg-foreground/5 rounded-xl border border-border/10 flex items-center px-4 gap-3">
                        <Search size={14} className="text-foreground/20" />
                        <div className="h-2 w-24 bg-foreground/10 rounded" />
                    </div>
                </div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="p-4 rounded-2xl border border-border/5 bg-foreground/[0.02] flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Briefcase className="text-primary" size={20} />
                            </div>
                            <div className="space-y-2">
                                <div className="h-3 w-32 bg-foreground/20 rounded" />
                                <div className="h-2 w-20 bg-foreground/10 rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }
];

export default function CodeVisual() {
    const [projectIndex, setProjectIndex] = useState(0);
    const [showUI, setShowUI] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setShowUI((prev) => {
                if (prev) {
                    setProjectIndex((idx) => (idx + 1) % projects.length);
                    return false;
                } else {
                    return true;
                }
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const project = projects[projectIndex];

    return (
        <div className="relative w-full max-w-2xl h-[550px] group select-none">
            {/* Background Glows - Theme Aware */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-transparent to-primary/10 blur-[80px] opacity-30 dark:opacity-50 group-hover:opacity-80 transition-opacity duration-1000" />
            
            {/* Main Window */}
            <motion.div className="absolute inset-0 bg-card/80 dark:bg-card/60 backdrop-blur-2xl border border-border/50 dark:border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] flex flex-col">
                {/* Header */}
                <div className="h-14 bg-foreground/[0.03] border-b border-border/50 dark:border-white/5 flex items-center justify-between px-8">
                    <div className="flex gap-2.5">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                        <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="flex items-center gap-3">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={project.filename}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex items-center gap-3"
                            >
                                <Terminal size={14} className="text-primary/50" />
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 dark:text-white/30">{project.filename}</span>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <div className={cn("transition-colors duration-500", showUI ? "text-primary" : "text-foreground/20 dark:text-white/20")}>
                        <Layout size={14} />
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 relative font-mono overflow-hidden">
                    <AnimatePresence mode="wait">
                        {!showUI ? (
                            <motion.div
                                key={`code-${projectIndex}`}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.02 }}
                                className="absolute inset-0 p-10 pt-14"
                            >
                                {/* Line Numbers */}
                                <div className="absolute left-0 top-0 bottom-0 w-16 bg-foreground/[0.02] border-r border-border/50 dark:border-white/5 flex flex-col items-center pt-14 gap-2">
                                    {Array.from({ length: 10 }).map((_, i) => (
                                        <span key={i} className="text-[10px] font-bold text-foreground/10 dark:text-white/10">{i + 1}</span>
                                    ))}
                                </div>
                                <div className="pl-12 space-y-2">
                                    {project.code.map((line, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.15 }}
                                            className="text-base md:text-lg flex items-center gap-4 h-7"
                                        >
                                            <span className={cn(
                                                "tracking-tight",
                                                i % 2 === 0 ? "text-primary dark:text-primary/90" : "text-foreground/80 dark:text-white/80"
                                            )}>
                                                {line}
                                            </span>
                                        </motion.div>
                                    ))}
                                    <motion.div 
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ repeat: Infinity, duration: 1 }}
                                        className="w-2.5 h-6 bg-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.8)] mt-2"
                                    />
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key={`ui-${projectIndex}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="absolute inset-0"
                            >
                                <div className="relative h-full flex flex-col">
                                    <div className="flex-1 overflow-hidden">
                                        {project.ui}
                                    </div>
                                    <div className="p-6 border-t border-border/50 dark:border-white/5 bg-foreground/[0.02] flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40 dark:text-white/40">Work:</span>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary">{project.name}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            {projects.map((_, i) => (
                                                <div 
                                                    key={i} 
                                                    className={cn(
                                                        "h-1.5 rounded-full transition-all duration-500",
                                                        i === projectIndex ? "w-6 bg-primary" : "w-1 bg-foreground/10 dark:bg-white/10"
                                                    )} 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
