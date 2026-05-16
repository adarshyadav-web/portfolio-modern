import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { Sparkles, Trophy, Star, Code2, Cpu, Globe, Rocket } from 'lucide-react';

export default function ProfessionalShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

    return (
        <section ref={containerRef} className="py-40 relative overflow-hidden bg-[#fafafa] dark:bg-background border-y border-border/40">
            {/* Aesthetic Background Elements - Light Theme Focused */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-primary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
                
                {/* Large Subtle background text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-black/[0.02] dark:text-white/[0.02] whitespace-nowrap select-none tracking-tighter">
                    EXCELLENCE
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Left side: Light & Aesthetic Image Display */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                    >
                        <motion.div 
                            style={{ rotate }}
                            className="relative aspect-[3/4.5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-8 border-white dark:border-white/5 bg-white dark:bg-muted/20"
                        >
                            <motion.div style={{ y: imageY }} className="h-[116%] w-full relative -top-[8%]">
                                <Image
                                    src="/images/adarsh-home.png"
                                    alt="Adarsh Kumar Yadav"
                                    fill
                                    className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                                    priority
                                />
                            </motion.div>

                            {/* Premium Overlay for light feel */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40" />
                        </motion.div>

                        {/* Aesthetic Floating Tags */}
                        <div className="absolute top-20 -left-10 z-20">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="bg-white/80 dark:bg-background/80 backdrop-blur-xl p-6 rounded-3xl border border-white dark:border-white/10 shadow-2xl"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-primary" />
                                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">Global Reach</span>
                                </div>
                                <p className="text-2xl font-black text-foreground tracking-tighter">Impact Driven</p>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right side: Elegant Content */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20"
                            >
                                <Sparkles size={14} />
                                <span className="text-[10px] font-black uppercase tracking-widest">Full Stack Mastery</span>
                            </motion.div>
                            
                            <motion.h2 
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-6xl md:text-8xl font-black text-foreground tracking-tighter uppercase leading-[0.85]"
                            >
                                Pure <br />
                                <span className="text-primary italic">Engineering</span> <br />
                                Elegance
                            </motion.h2>
                        </div>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-3xl text-muted-foreground font-medium leading-snug max-w-xl"
                        >
                            Creating seamless digital experiences where clean logic meets premium design aesthetics.
                        </motion.p>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { icon: Trophy, label: 'Success Rate', value: '100%' },
                                { icon: Rocket, label: 'Deployment', value: 'Production' },
                            ].map((item, i) => (
                                <motion.div 
                                    key={item.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                    className="p-8 rounded-[2rem] border border-border/50 bg-white dark:bg-card/50 shadow-sm hover:shadow-xl transition-all duration-500"
                                >
                                    <div className="flex items-center gap-3 text-primary mb-4">
                                        <item.icon size={16} />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{item.label}</span>
                                    </div>
                                    <p className="text-4xl font-black text-foreground tracking-tighter">{item.value}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
