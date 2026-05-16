'use client';

import { useState } from 'react';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/project-card';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LayoutGrid, Rocket, Globe, Database, Palette } from 'lucide-react';

const categories = ['All', 'Full Stack', 'Frontend', 'SaaS', 'Client Work'] as const;
const categoryIcons = {
    'All': LayoutGrid,
    'Full Stack': Database,
    'Frontend': Palette,
    'SaaS': Rocket,
    'Client Work': Globe
};

export default function ProjectArchive() {
    const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');

    const filteredProjects = activeCategory === 'All' 
        ? projects 
        : projects.filter(p => p.category === activeCategory);

    return (
        <section className="py-32 bg-white dark:bg-background">
            <div className="container-standard">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
                    <div className="text-center w-full">
                        <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Discovery Archive</h2>
                        <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]">Selected Creations</p>
                    </div>

                    {/* Modern Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-2 md:gap-3 w-full max-w-4xl mx-auto">
                        {categories.map((category) => {
                            const Icon = categoryIcons[category];
                            return (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={cn(
                                        "group flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all duration-500 border",
                                        activeCategory === category 
                                            ? "bg-primary text-primary-foreground border-primary shadow-xl shadow-primary/20" 
                                            : "bg-muted/10 text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground"
                                    )}
                                >
                                    <Icon size={12} className={cn(
                                        "transition-transform duration-500",
                                        activeCategory === category ? "scale-110" : "group-hover:scale-110"
                                    )} />
                                    {category}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.slug}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <ProjectCard project={project} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredProjects.length === 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-32 text-center"
                    >
                        <p className="text-muted-foreground font-medium">No projects found in this category.</p>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
