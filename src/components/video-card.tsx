'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoCardProps {
    videoUrl: string;
    thumbnail: string;
    title: string;
    className?: string;
}

export default function VideoCard({ videoUrl, thumbnail, title, className }: VideoCardProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className={cn(
            "group relative rounded-[2.5rem] overflow-hidden bg-black aspect-video border border-white/10 shadow-2xl w-full h-full",
            className
        )}>
            {/* Video Element */}
            <video
                ref={videoRef}
                src={videoUrl}
                poster={thumbnail}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                loop
                muted={isMuted}
                playsInline
            />

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Controls Overlay */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex justify-between items-start">
                    <div />
                    <button 
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-primary transition-colors"
                    >
                        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={togglePlay}
                            className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-xl shadow-primary/20 hover:scale-110 transition-transform"
                        >
                            {isPlaying ? <Pause size={18} className="md:w-6 md:h-6" fill="currentColor" /> : <Play size={18} className="ml-0.5 md:ml-1 md:w-6 md:h-6" fill="currentColor" />}
                        </button>
                        <div>
                            <p className="text-white font-black uppercase tracking-tight leading-none mb-1">Watch Walkthrough</p>
                            <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Real-time Dashboard Flow</p>
                        </div>
                    </div>
                    
                    <button className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-colors">
                        <Maximize2 size={18} />
                    </button>
                </div>
            </div>

            {/* Initial Play Button (Visible when not playing) */}
            <AnimatePresence>
                {!isPlaying && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 flex items-center justify-center text-white shadow-2xl">
                            <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl shadow-primary/40">
                                <Play size={20} className="ml-0.5 md:ml-1 md:w-8 md:h-8" fill="currentColor" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Progress Bar Placeholder */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                <motion.div 
                    initial={{ width: "0%" }}
                    animate={isPlaying ? { width: "100%" } : { width: "0%" }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="h-full bg-primary"
                />
            </div>
        </div>
    );
}
