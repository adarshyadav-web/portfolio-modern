'use client'

import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import { motion, Variants, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { Mail, MessageCircle, Link2, Download } from 'lucide-react'
import { aboutData } from '@/data/about'
import Typewriter from './ui/typewriter'
import { useRef, useState, useEffect, useMemo } from 'react'
import { useTheme } from 'next-themes'

function AnimatedBackground({ sphereColor }: { sphereColor: string }) {
    return (
        <group>
            <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5}>
                <Sphere args={[1, 128, 128]} scale={3.2}>
                    <MeshDistortMaterial
                        color={sphereColor}
                        attach="material"
                        distort={0.45}
                        speed={2}
                        roughness={0.2}
                        metalness={0.9}
                        emissive={sphereColor}
                        emissiveIntensity={0.2}
                    />
                </Sphere>
            </Float>
        </group>
    )
}

export default function Hero3D() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [mounted, setMounted] = useState(false)
    const [textIndex, setTextIndex] = useState(0)
    
    useEffect(() => {
        setMounted(true)
    }, [])

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    })

    const vibeColors = useMemo(() => [
        '#06b6d4', // Frontend Development
        '#06b6d4', '#06b6d4', '#06b6d4', '#06b6d4', '#06b6d4', '#06b6d4', '#06b6d4', // HTML5 to TypeScript
        '#10b981', // Backend Development
        '#10b981', '#10b981', '#10b981', '#10b981', '#10b981', '#10b981', // Node to Auth
        '#6366f1', // Database Management
        '#6366f1', '#6366f1', // MongoDB, MySQL
        '#f59e0b', // Tools & Technologies
        '#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b', // Git to AWS
    ], []);

    const sphereColor = useMemo(() => {
        if (!mounted) return '#D4AF37'
        return vibeColors[textIndex % vibeColors.length]
    }, [mounted, textIndex, vibeColors])

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
        visible: { 
            opacity: 1, 
            y: 0, 
            filter: 'blur(0px)',
            transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const socialLinks = [
        { icon: Mail, href: `mailto:${aboutData.email}`, label: "Email", color: "hover:bg-red-500" },
        { 
            isCustom: true,
            icon: () => (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
            ), 
            href: "https://www.instagram.com/code_with_chay?igsh=MXcyd3ViN3lwd3kweg==", 
            label: "Instagram",
            color: "hover:bg-[#E4405F]" 
        },
        { 
            isCustom: true,
            icon: () => (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
            ), 
            href: "https://github.com/adarshyadav-web", 
            label: "GitHub",
            color: "hover:bg-[#333]"
        },
        { 
            isCustom: true,
            icon: () => (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
            ), 
            href: "https://linkedin.com/in/adarsh-kumar-yadav23", 
            label: "LinkedIn",
            color: "hover:bg-[#0077B5]"
        },
        { 
            isCustom: true,
            icon: () => (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
            ), 
            href: "https://wa.me/918009087159?text=Hello%20Adarsh%2C%20I%20just%20explored%20your%20digital%20portfolio%20and%20I%20am%20very%20impressed%20with%20your%20work.%20I%20would%20like%20to%20discuss%20a%20potential%20collaboration%20or%20project.%20Are%20you%20available%20for%20a%20brief%20conversation%3F", 
            label: "WhatsApp",
            color: "hover:bg-[#25D366]"
        },
    ];

    return (
        <div ref={containerRef} className="h-screen w-full relative overflow-hidden bg-background flex items-center justify-center">
            {/* 3D Scene Background */}
            <motion.div style={{ y, opacity }} className="absolute inset-0 z-10 opacity-30 dark:opacity-40">
                <Canvas
                    camera={{ position: [0, 0, 4.5], fov: 65 }}
                    gl={{ antialias: true, alpha: true }}
                >
                    <ambientLight intensity={0.6} />
                    <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.5} color={sphereColor} />
                    <pointLight position={[-10, -10, -10]} intensity={1} color={sphereColor} />
                    <AnimatedBackground sphereColor={sphereColor} />
                </Canvas>
            </motion.div>

            {/* Content Container - Centered */}
            <div className="relative z-20 w-full max-w-7xl px-6 flex flex-col items-center justify-center text-center pt-0 md:pt-32">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    style={{ scale }}
                    className="relative flex flex-col items-center max-w-4xl"
                >
                    <motion.p 
                        variants={itemVariants}
                        className="text-primary font-black uppercase tracking-[0.6em] text-[9px] md:text-xs mb-4 md:mb-8"
                    >
                        Adarsh Kumar Yadav
                    </motion.p>
                    
                    <motion.h1 
                        variants={itemVariants}
                        className="text-[clamp(2.2rem,11vw,4rem)] md:text-[clamp(4rem,10vw,5.5rem)] lg:text-[clamp(5rem,12vw,7rem)] font-black mb-6 md:mb-10 tracking-tighter leading-[1.1] md:leading-[0.9] text-foreground uppercase"
                    >
                        Full Stack <br />
                        <span className="text-shiny">Developer</span>
                    </motion.h1>

                    <motion.div variants={itemVariants} className="mb-8 md:mb-10">
                        <Typewriter 
                            texts={[
                                "Frontend Development", "HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "TypeScript",
                                "Backend Development", "Node.js", "Express.js", "REST APIs", "JWT Authentication", "API Integration", "Authentication & Authorization",
                                "Database Management", "MongoDB", "MySQL",
                                "Tools & Technologies", "Git", "GitHub", "Postman", "VS Code", "AI Tools", "AWS"
                            ]}
                            onIndexChange={setTextIndex}
                            className="text-[clamp(1.2rem,6vw,2rem)] md:text-[clamp(2rem,4vw,3.5rem)] font-black text-foreground tracking-tighter uppercase"
                        />
                    </motion.div>
                    
                    <motion.p 
                        variants={itemVariants}
                        className="text-xs md:text-base font-medium text-black dark:text-muted-foreground mb-8 md:mb-10 max-w-xl leading-relaxed"
                    >
                        Crafting premium, production-grade web applications with a focus on performance and minimalist design.
                    </motion.p>
                    
                    <motion.div 
                        variants={itemVariants}
                        className="flex flex-col items-center gap-8 md:gap-10 pointer-events-auto w-full"
                    >
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
                            <Link 
                                href="/projects" 
                                className="group/btn relative px-6 md:px-10 py-4 md:py-5 border border-primary text-primary rounded-2xl font-black text-[9px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                            >
                                <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
                                <span className="relative z-10 flex items-center gap-2">
                                    Explore Work
                                </span>
                            </Link>

                            <a 
                                href="/resume.jpg" 
                                download="Adarsh_Kumar_Yadav_Resume.jpg"
                                className="group/resume relative px-6 md:px-10 py-4 md:py-5 border border-primary text-primary rounded-2xl font-black text-[9px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                            >
                                <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover/resume:translate-y-0 transition-transform duration-500 ease-out" />
                                <span className="relative z-10 flex items-center gap-3">
                                    Download Resume
                                    <Download size={14} className="md:w-4 md:h-4 group-hover/resume:translate-y-1 transition-transform duration-500" />
                                </span>
                            </a>
                        </div>
                        
                        {/* Quick Social Icons */}
                        <div className="flex items-center justify-center gap-3 md:gap-4">
                            {socialLinks.map((social, i) => (
                                <Link
                                    key={i}
                                    href={social.href}
                                    className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-muted/20 flex items-center justify-center text-muted-foreground ${social.color} hover:text-white hover:scale-110 group transition-all duration-500 border border-border/50 hover:border-transparent shadow-xl hover:shadow-2xl`}
                                    title={social.label}
                                >
                                    {social.isCustom ? (
                                        <div className="scale-[0.55] md:scale-[0.8]">
                                            <social.icon />
                                        </div>
                                    ) : (
                                        <social.icon size={16} className="md:w-5 md:h-5 group-hover:rotate-12 transition-transform duration-500" />
                                    )}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none" />
        </div>
    )
}
