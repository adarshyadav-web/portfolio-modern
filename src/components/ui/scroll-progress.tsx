'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPosition = window.scrollY;
            const progressPercent = totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0;
            setProgress(Math.min(100, Math.max(0, progressPercent)));
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[110] h-1 bg-gradient-to-r from-primary via-primary/70 to-transparent origin-left">
            <div
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

