'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/skills', label: 'Tech Stack' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on path change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-8 px-6 pointer-events-none">
                <motion.nav
                    className={cn(
                        "pointer-events-auto flex items-center justify-between rounded-full border shadow-2xl backdrop-blur-2xl transition-all duration-500 cubic-bezier origin-top",
                        isScrolled
                            ? "bg-background/80 border-primary/20 py-3 px-8 w-[95%] md:w-[70%] max-w-4xl"
                            : "bg-background/40 border-border/40 py-5 px-6 md:px-12 w-full max-w-7xl"
                    )}
                >
                    <Link href="/" className="flex items-center gap-2 group shrink-0">
                        <span className="font-heading font-[800] text-xl md:text-2xl tracking-[0.2em] transition-all duration-500 group-hover:text-primary text-foreground uppercase">
                            Adarsh<span className="text-primary">.</span>dev
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-2 lg:gap-4">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "relative px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-500",
                                        isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    <span className="relative z-10">{link.label}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-pill"
                                            className="absolute inset-0 bg-primary/10 rounded-full border border-primary/20"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 300,
                                                damping: 30
                                            }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeToggle />

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
                            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                        </button>
                    </div>
                </motion.nav>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[90] bg-background/80 backdrop-blur-3xl md:hidden"
                    >
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="h-full pt-48 pb-12 px-10 flex flex-col items-center gap-10"
                        >
                            {navLinks.map((link, index) => {
                                const isActive = pathname === link.href;
                                return (
                                    <motion.div
                                        key={link.href}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        transition={{ 
                                            duration: 0.5,
                                            delay: index * 0.1,
                                            ease: [0.22, 1, 0.36, 1]
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            className={cn(
                                                "relative text-5xl font-black uppercase tracking-tighter transition-all duration-500",
                                                isActive ? "text-primary italic" : "text-foreground/40 hover:text-primary"
                                            )}
                                        >
                                            {isActive && (
                                                <motion.span 
                                                    layoutId="mobile-nav-indicator"
                                                    className="absolute -left-8 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full blur-[2px]" 
                                                />
                                            )}
                                            {link.label}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                            
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="mt-auto text-center"
                            >
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/40 mb-2">Available for projects</p>
                                <p className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase">Lucknow, India — 2025</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
