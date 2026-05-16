'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface ParallaxImageProps {
    src: string;
    alt: string;
    className?: string;
    opacity?: number;
    variant?: 'legacy' | 'background';
    priority?: boolean;
}

export default function ParallaxImage({ 
    src, 
    alt, 
    className = "", 
    opacity = 0.15,
    variant = 'legacy',
    priority = false
}: ParallaxImageProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.1]);
    const blur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(0px)", "blur(1px)", "blur(2px)"]);

    return (
        <div ref={ref} className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-0 ${className}`}>
            <motion.div 
                style={{ y, scale, filter: blur, opacity }}
                className={variant === 'background' ? "relative w-full h-full" : "relative w-full h-full flex items-center justify-center lg:justify-start lg:pl-[10%]"}
            >
                <Image 
                    src={src} 
                    alt={alt} 
                    fill
                    priority={priority}
                    quality={90}
                    decoding="async"
                    className={variant === 'background' 
                        ? "object-contain object-right-bottom transition-all duration-1000"
                        : "object-contain object-bottom transition-all duration-1000"
                    }
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 50vw"
                />
                
                {/* Refined Gradient Masks */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background opacity-80" />
                {variant === 'legacy' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent hidden lg:block" />
                )}
                {variant === 'background' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-40" />
                )}
            </motion.div>
        </div>
    );
}
