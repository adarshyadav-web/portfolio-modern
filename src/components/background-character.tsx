'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

export default function BackgroundCharacter() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    
    // Track scroll across the whole page
    const { scrollYProgress } = useScroll();

    // Movement transformations
    const yRaw = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const rotateRaw = useTransform(scrollYProgress, [0, 1], [0, 25]);
    
    // Smooth the scroll movement
    const y = useSpring(yRaw, { stiffness: 50, damping: 20 });
    const rotate = useSpring(rotateRaw, { stiffness: 50, damping: 20 });
    
    const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.8, 1, 1, 0.5]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);

    // Mouse parallax
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = (clientX / innerWidth - 0.5) * 30;
            const y = (clientY / innerHeight - 0.5) * 30;
            setMousePos({ x, y });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const springX = useSpring(mousePos.x, { stiffness: 100, damping: 30 });
    const springY = useSpring(mousePos.y, { stiffness: 100, damping: 30 });

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <motion.div
                style={{
                    y,
                    rotate,
                    opacity,
                    scale,
                    x: springX,
                    top: "10%",
                    right: "-5%"
                }}
                className="absolute w-[400px] md:w-[700px] lg:w-[1000px] h-auto opacity-40 select-none grayscale-[20%] blur-[2px] hover:blur-0 transition-all duration-1000"
            >
                <div className="relative w-full h-full">
                    <Image
                        src="/images/user-3d.png"
                        alt="3D Background Character"
                        width={1000}
                        height={1000}
                        priority
                        className="object-contain drop-shadow-[0_0_100px_rgba(var(--primary-rgb),0.15)]"
                    />
                    {/* Ambient Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[150px] -z-10" />
                </div>
            </motion.div>
        </div>
    );
}
