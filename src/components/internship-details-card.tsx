"use client";

import { motion } from "framer-motion";
import { ExternalLink, Calendar, Briefcase, Award, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Project {
    title: string;
    description: string;
    link?: string;
}

interface InternshipProps {
    id: string;
    organization: string;
    role: string;
    duration: string;
    description: string;
    certificate?: string;
    projects: Project[];
    index: number;
}

export default function InternshipDetailsCard({ 
    id,
    organization, 
    role, 
    duration, 
    description, 
    certificate, 
    projects,
    index 
}: InternshipProps) {
    return (
        <motion.div
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative"
        >
            <div className="glass-card p-8 md:p-12 border-border/50 hover:border-primary/30 transition-all duration-700">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left: Info */}
                    <div className="lg:col-span-7 space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
                                <Briefcase size={14} />
                                <span>{organization}</span>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-black text-foreground tracking-tighter uppercase leading-none">
                                {role}
                            </h3>
                            <div className="flex items-center gap-2 text-muted-foreground font-medium text-sm">
                                <Calendar size={14} className="text-primary" />
                                {duration}
                            </div>
                        </div>

                        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                            {description}
                        </p>

                        <div className="space-y-4 pt-4">
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em]">Contribution Level</span>
                                <span className="text-[11px] font-black text-primary uppercase">100% Complete</span>
                            </div>
                            <div className="w-full bg-primary/10 rounded-full h-1.5 overflow-hidden border border-primary/5">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "100%" }}
                                    transition={{ duration: 1.8, delay: 0.2, ease: "circOut" }}
                                    viewport={{ once: true }}
                                    className="h-full bg-primary relative"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                                </motion.div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground flex items-center gap-2">
                                <CheckCircle2 size={16} className="text-primary" />
                                Key Projects
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {projects.map((project, idx) => (
                                    <div 
                                        key={idx}
                                        className="p-4 rounded-xl bg-primary/5 border border-primary/10 hover:border-primary/30 transition-colors group/project"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h5 className="font-bold text-foreground group-hover/project:text-primary transition-colors">
                                                {project.title}
                                            </h5>
                                            {project.link && (
                                                <Link href={project.link} className="text-primary hover:scale-110 transition-transform">
                                                    <ExternalLink size={14} />
                                                </Link>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-muted-foreground leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Certificate */}
                    <div className="lg:col-span-5 relative">
                        {certificate ? (
                            <div className="lg:sticky lg:top-32 flex items-center justify-center h-full min-h-[400px] py-4">
                                <motion.div 
                                    whileHover={{ scale: 1.05 }}
                                    className={`relative w-full rounded-2xl overflow-hidden border border-border/50 group/cert shadow-2xl bg-black/5 dark:bg-white/5 backdrop-blur-sm ${
                                        certificate.includes('codec') || certificate.includes('codealpha') ? 'aspect-[3/4] max-w-[320px]' : 'aspect-[4/3]'
                                    }`}
                                >
                                    <Image
                                        src={certificate}
                                        alt={`${organization} Certificate`}
                                        fill
                                        className="object-contain p-2 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover/cert:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                            <Award size={14} />
                                            Verified Certificate
                                        </span>
                                    </div>
                                </motion.div>
                            </div>
                        ) : (
                            <div className="h-full min-h-[400px] flex items-center justify-center rounded-2xl border-2 border-dashed border-border/50 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
                                Certificate Pending
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </motion.div>
    );
}
