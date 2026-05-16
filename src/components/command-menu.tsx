'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, Briefcase, User, Mail, FileText, X, Command } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const actions = [
    { id: 'home', title: 'Home', icon: Home, shortcut: 'H', href: '/' },
    { id: 'projects', title: 'Projects', icon: Briefcase, shortcut: 'P', href: '/projects' },
    { id: 'about', title: 'About Me', icon: User, shortcut: 'A', href: '/about' },
    { id: 'contact', title: 'Contact', icon: Mail, shortcut: 'C', href: '/contact' },
    { id: 'resume', title: 'Download Resume', icon: FileText, shortcut: 'R', href: '/resume.jpg', download: true },
];

export default function CommandMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const router = useRouter();

    const filteredActions = actions.filter(action =>
        action.title.toLowerCase().includes(search.toLowerCase())
    );

    const toggleMenu = useCallback(() => setIsOpen(prev => !prev), []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                toggleMenu();
            }
            if (e.key === 'Escape') setIsOpen(false);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [toggleMenu]);

    const handleAction = useCallback((action: typeof actions[0]) => {
        setIsOpen(false);
        setSearch('');
        if (action.download) {
            const link = document.createElement('a');
            link.href = action.href;
            link.download = "Adarsh_Kumar_Yadav_Resume.jpg";
            link.click();
        } else {
            router.push(action.href);
        }
    }, [router]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setSearch('');
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-[200] bg-background/80 backdrop-blur-md"
                    />
                    <div className="fixed inset-0 z-[201] flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className="w-full max-w-2xl bg-card border border-border/50 rounded-3xl shadow-2xl pointer-events-auto overflow-hidden"
                        >
                            <div className="relative flex items-center px-6 py-4 border-b border-border/50">
                                <Search className="w-5 h-5 text-muted-foreground mr-4" />
                                <input
                                    autoFocus
                                    placeholder="Type a command or search..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground py-2 font-medium"
                                />
                                <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-muted/50 border border-border/50 ml-4">
                                    <span className="text-[10px] font-bold text-muted-foreground">ESC</span>
                                </div>
                            </div>

                            <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
                                {filteredActions.length > 0 ? (
                                    <div className="space-y-2">
                                        <p className="px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Navigation</p>
                                        {filteredActions.map((action, index) => (
                                            <button
                                                key={action.id}
                                                onClick={() => handleAction(action)}
                                                onMouseEnter={() => setSelectedIndex(index)}
                                                className={cn(
                                                    "w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all duration-300 group",
                                                    selectedIndex === index ? "bg-primary/10 text-primary" : "hover:bg-muted/30 text-muted-foreground"
                                                )}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={cn(
                                                        "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                                                        selectedIndex === index ? "bg-primary text-primary-foreground scale-110" : "bg-muted/50 group-hover:bg-muted"
                                                    )}>
                                                        <action.icon size={18} />
                                                    </div>
                                                    <span className="font-bold uppercase tracking-[0.1em] text-xs">{action.title}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-muted/50 border border-border/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-[10px] font-bold text-muted-foreground">{action.shortcut}</span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-12 text-center">
                                        <p className="text-muted-foreground font-medium">No results found for &quot;{search}&quot;</p>
                                    </div>
                                )}
                            </div>

                            <div className="px-6 py-4 border-t border-border/50 bg-muted/20 flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-2">
                                        <div className="p-1 rounded bg-muted border border-border/50">
                                            <Command size={10} className="text-muted-foreground" />
                                        </div>
                                        <span className="text-[10px] font-medium text-muted-foreground">Select</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="p-1 rounded bg-muted border border-border/50">
                                            <X size={10} className="text-muted-foreground" />
                                        </div>
                                        <span className="text-[10px] font-medium text-muted-foreground">Close</span>
                                    </div>
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40">Adarsh.dev</p>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
