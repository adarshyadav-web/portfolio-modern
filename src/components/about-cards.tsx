"use client";

import { motion } from "framer-motion";
import { Code2, FolderKanban, GraduationCap, Lightbulb } from "lucide-react";
import Link from "next/link";

const aboutCards = [
    {
        icon: GraduationCap,
        title: "Experience",
        value: "Internships",
        description: "MERN Stack & Web Dev",
        href: "/experience"
    },
    {
        icon: FolderKanban,
        title: "Projects",
        value: "3+ Major",
        description: "Full Stack Solutions",
        href: "/projects"
    },
    {
        icon: Code2,
        title: "Technologies",
        value: "15+ Skills",
        description: "Frontend & Backend",
        href: "/skills"
    },
    {
        icon: Lightbulb,
        title: "Focus",
        value: "Scaling",
        description: "Problem Solving"
    }
];

export default function AboutCards() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto px-10 sm:px-6 md:px-0">
            {aboutCards.map((card, index) => {
                const CardContent = (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        className="bg-card/60 border border-border/50 p-5 sm:p-8 md:p-10 flex flex-col items-center text-center group rounded-2xl transition-all duration-700 h-full cursor-pointer"
                    >
                        <div className="w-11 h-11 sm:w-14 sm:h-14 bg-primary/10 rounded-xl sm:rounded-2xl flex items-center justify-center text-primary mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500">
                            <card.icon size={22} className="sm:size-[28px]" />
                        </div>
                        <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-2 sm:mb-3">
                            {card.title}
                        </span>
                        <h4 className="text-lg sm:text-2xl font-bold text-foreground mb-1.5 sm:mb-2">
                            {card.value}
                        </h4>
                        <p className="text-[8px] sm:text-[10px] font-medium text-muted-foreground tracking-[0.1em] leading-relaxed">
                            {card.description}
                        </p>
                    </motion.div>
                );

                if (card.href) {
                    return (
                        <Link key={card.title} href={card.href} className="block h-full">
                            {CardContent}
                        </Link>
                    );
                }

                return (
                    <div key={card.title} className="h-full">
                        {CardContent}
                    </div>
                );
            })}
        </div>
    );
}
