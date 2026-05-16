'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const isLight = mounted && resolvedTheme === 'light';

    return (
        <Button
            variant="ghost"
            size="sm"
            type="button"
            aria-label="Toggle theme"
            onClick={() => setTheme(isLight ? 'dark' : 'light')}
            className="w-9 h-9 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all duration-300"
        >
            {isLight ? (
                <Moon className="h-[1.1rem] w-[1.1rem] text-foreground" />
            ) : (
                <Sun className="h-[1.1rem] w-[1.1rem] text-foreground" />
            )}
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}

