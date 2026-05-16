'use client';
import Link from 'next/link';
import { Mail, Globe, ArrowUpRight } from 'lucide-react';
import { aboutData } from '@/data/about';
import { socialLinks, contactInfo } from '@/data/contact-data';
import { cn } from '@/lib/utils';

export default function Footer() {
    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/projects', label: 'Projects' },
        { href: '/skills', label: 'Tech Stack' },
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
    ];

    return (
        <footer className="bg-background border-t border-border/50 relative overflow-hidden">
            {/* Top Gradient Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            
            <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
                    {/* Brand Section */}
                    <div className="flex flex-col items-center md:items-start gap-6 lg:col-span-1 text-center md:text-left">
                        <Link href="/" className="group">
                            <span className="font-heading font-[800] text-2xl md:text-3xl tracking-[0.2em] text-foreground uppercase">
                                Adarsh<span className="text-primary group-hover:animate-pulse">.</span>dev
                            </span>
                        </Link>
                        <p className="text-[11px] md:text-xs text-muted-foreground font-medium leading-relaxed max-w-xs mx-auto md:mx-0">
                            Crafting high-performance, premium digital experiences with a focus on precision, aesthetics, and user-centric engineering.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social, i) => (
                                <Link 
                                    key={i}
                                    href={social.href} 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-10 h-10 rounded-xl bg-muted/20 flex items-center justify-center text-muted-foreground ${social.color} transition-all duration-500 hover:scale-110 shadow-lg border border-border/50`}
                                    title={social.label}
                                >
                                    <social.icon className="h-4 w-4" />
                                </Link>
                            ))}
                        </div>
                    </div>
                    
                    {/* Navigation Section */}
                    <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Explore</h4>
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.href} 
                                    href={link.href} 
                                    className="group flex items-center gap-2 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-all duration-300"
                                >
                                    <span className="w-0 h-px bg-primary group-hover:w-4 transition-all duration-300" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Direct Contact Section */}
                    <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Connect</h4>
                        <div className="flex flex-col gap-6 w-full items-center md:items-start">
                            {contactInfo.filter(info => ['Email', 'WhatsApp'].includes(info.label)).map((info) => (
                                <Link 
                                    key={info.label}
                                    href={info.href} 
                                    target={info.label === 'WhatsApp' ? "_blank" : undefined}
                                    className={cn(
                                        "group flex items-center gap-4 text-muted-foreground transition-all duration-500",
                                        info.color
                                    )}
                                >
                                    <div className={cn(
                                        "w-12 h-12 rounded-xl bg-muted/20 flex items-center justify-center transition-all duration-500 border border-border/50",
                                        info.label === 'Email' ? "group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20" : "group-hover:bg-[#25D366]/10 group-hover:text-[#25D366] group-hover:border-[#25D366]/20"
                                    )}>
                                        <info.icon className="h-5 w-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60 text-left">{info.label}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.1em]">{info.value}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Recognition Section */}
                    <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Location</h4>
                        <div className="flex items-center gap-4 text-muted-foreground">
                            <div className="w-12 h-12 rounded-xl bg-muted/20 flex items-center justify-center border border-border/50">
                                <Globe className="h-5 w-5" />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Lucknow, India</span>
                                <span className="text-[9px] font-medium text-muted-foreground/60 italic">Available Worldwide</span>
                            </div>
                        </div>
                        <div className="pt-6 border-t border-border/50 w-full">
                            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground leading-relaxed">
                                Engineered for high availability and performance.
                            </p>
                        </div>
                    </div>
                </div>
                
                {/* Bottom Footer Bar */}
                <div className="pt-12 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                            © {new Date().getFullYear()} {aboutData.name}
                        </p>
                        <div className="hidden md:block h-3 w-px bg-border/50" />
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">
                            Engineering Digital Success
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-8">
                        <button 
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                            Back to top
                            <div className="w-8 h-8 rounded-full bg-muted/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 border border-border/50 group-hover:border-transparent">
                                <ArrowUpRight className="h-4 w-4 -rotate-45" />
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
