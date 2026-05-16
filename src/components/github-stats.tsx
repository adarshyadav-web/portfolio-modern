'use client';

import { motion } from 'framer-motion';
import { Star, GitBranch, Users, Code2, Calendar, Flame, Trophy } from 'lucide-react';
import { useEffect, useState, useMemo } from 'react';

interface ContributionDay {
    date: string;
    count: number;
    level: number;
}

interface GithubData {
    repos: number;
    stars: number;
    followers: number;
    activity: string;
    languages: { name: string; percentage: number; color: string }[];
    contributions: ContributionDay[];
    totalContributions: number;
    latestRepo: string;
    streak: {
        current: number;
        best: number;
        total: number;
    };
}

const LANGUAGE_COLORS: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Default: '#D4AF37'
};

const CONTRIBUTION_LEVELS = [
    'bg-muted/10',
    'bg-primary/20',
    'bg-primary/40',
    'bg-primary/70',
    'bg-primary'
];

export default function GithubStats() {
    const githubUsername = 'adarshyadav-web';
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [data, setData] = useState<GithubData>({
        repos: 0, stars: 0, followers: 0, activity: 'High', languages: [], contributions: [], totalContributions: 0,
        latestRepo: '...',
        streak: { current: 0, best: 0, total: 0 }
    });

    const years = useMemo(() => {
        const currentYear = new Date().getFullYear();
        return Array.from({ length: 3 }, (_, i) => currentYear - i);
    }, []);

    const fetchGithubData = async () => {
        try {
            const [userRes, reposRes, contribRes] = await Promise.all([
                fetch(`https://api.github.com/users/${githubUsername}`),
                fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`),
                fetch(`https://github-contributions-api.deno.dev/${githubUsername}.json`)
            ]);
            
            const userData = await userRes.json();
            const reposData = await reposRes.json();
            const contribData = await contribRes.json();

            const totalStars = Array.isArray(reposData) ? reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0) : 0;
            const latestRepo = Array.isArray(reposData) && reposData.length > 0 ? reposData[0].name : 'N/A';
            
            const langMap: Record<string, number> = {};
            if (Array.isArray(reposData)) {
                reposData.forEach((repo: any) => { if (repo.language) langMap[repo.language] = (langMap[repo.language] || 0) + 1; });
            }

            const totalLangs = Object.values(langMap).reduce((a, b) => a + b, 0);
            const sortedLangs = Object.entries(langMap)
                .map(([name, count]) => ({
                    name, percentage: Math.round((count / totalLangs) * 100),
                    color: LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Default
                }))
                .sort((a, b) => b.percentage - a.percentage).slice(0, 5);

            const rawContributions = (contribData.contributions || []).flat();
            const levelMap: Record<string, number> = {
                'NONE': 0, 'FIRST_QUARTILE': 1, 'SECOND_QUARTILE': 2, 'THIRD_QUARTILE': 3, 'FOURTH_QUARTILE': 4
            };

            const processedContributions: ContributionDay[] = rawContributions.map((d: any) => ({
                date: d.date,
                count: d.contributionCount || 0,
                level: levelMap[d.contributionLevel] || 0
            }));

            setData({
                repos: userData.public_repos || 0,
                stars: totalStars || 0,
                followers: userData.followers || 0,
                activity: 'Consistent',
                languages: sortedLangs,
                contributions: processedContributions,
                totalContributions: contribData.totalContributions || 0,
                latestRepo,
                streak: {
                    current: contribData.currentStreak?.length || 0,
                    best: contribData.longestStreak?.length || 0,
                    total: contribData.totalContributions || 0
                }
            });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching GitHub data:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGithubData();
        const interval = setInterval(fetchGithubData, 300000); // Auto-refresh every 5 minutes
        return () => clearInterval(interval);
    }, [githubUsername]);

    const filteredContributions = useMemo(() => {
        if (!data.contributions || data.contributions.length === 0) return [];
        
        // Filter by year
        const yearDays = data.contributions.filter(d => d?.date && d.date.startsWith(selectedYear.toString()));
        if (yearDays.length === 0) return [];

        // Align with day of week (0 = Sunday, 1 = Monday, etc.)
        const firstDay = new Date(yearDays[0].date);
        const dayOfWeek = firstDay.getDay(); // 0-6
        
        // Pad beginning of year to align with Sunday-Saturday grid
        const padding = Array.from({ length: dayOfWeek }, () => ({
            date: '',
            count: 0,
            level: 0
        }));
        
        return [...padding, ...yearDays];
    }, [data.contributions, selectedYear]);

    if (loading) {
        return (
            <section className="py-24 bg-background">
                <div className="container mx-auto px-6 max-w-7xl animate-pulse">
                    <div className="h-64 bg-muted/20 rounded-3xl mb-8" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="h-48 bg-muted/20 rounded-3xl" />
                        <div className="h-48 bg-muted/20 rounded-3xl" />
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 relative overflow-hidden bg-background border-b border-border/50">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
                    <div className="text-center md:text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4 mb-4 justify-center md:justify-start"
                        >
                            <div className="w-12 h-[1px] bg-primary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Live Pulse</span>
                        </motion.div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-black text-foreground tracking-tighter uppercase"
                        >
                            GitHub <span className="text-primary italic">Ecosystem</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-muted-foreground text-sm font-medium mt-4 tracking-widest uppercase opacity-60"
                        >
                            Verified Real-time metrics & contribution stream
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                    >
                        <a 
                            href={`https://github.com/${githubUsername}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center gap-3 px-8 py-4 border border-primary text-primary rounded-xl font-black text-[10px] uppercase tracking-[0.2em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                        >
                            <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            <span className="relative z-10 flex items-center gap-2">
                                View Profile <GitBranch size={14} className="group-hover:rotate-12 transition-transform duration-500" />
                            </span>
                        </a>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="lg:col-span-2 glass-card p-10 border-border/50 relative overflow-hidden group">
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-12">
                                <div className="space-y-1">
                                    <p className="text-sm text-muted-foreground font-medium max-w-xl italic">&quot;Code is my language, GitHub is my story.&quot;</p>
                                    <p className="text-[9px] text-primary/60 font-bold uppercase tracking-widest">Live Auto-Update Enabled</p>
                                </div>
                                <div className="flex gap-2">
                                    {years.map(year => (
                                        <button key={year} onClick={() => setSelectedYear(year)} className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${selectedYear === year ? 'bg-primary text-primary-foreground' : 'bg-muted/20 text-muted-foreground hover:bg-muted/40'}`}>
                                            {year}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                                {[
                                    { label: 'Repos', value: data.repos, icon: GitBranch },
                                    { label: 'Stars', value: data.stars, icon: Star },
                                    { label: 'Followers', value: data.followers, icon: Users },
                                    { label: 'Total Contrib', value: data.totalContributions, icon: Trophy }
                                ].map((stat, i) => (
                                    <div key={stat.label} className="space-y-3">
                                        <div className="flex items-center gap-2 text-primary"><stat.icon size={14} /><span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span></div>
                                        <p className="text-4xl font-black text-foreground tracking-tighter">{stat.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-10 border-border/50">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-primary mb-10">Stack Distribution</h4>
                        <div className="space-y-6">
                            {data.languages.map((lang, i) => (
                                <div key={lang.name} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold uppercase"><span>{lang.name}</span><span className="text-muted-foreground">{lang.percentage}%</span></div>
                                    <div className="h-1.5 w-full bg-muted/30 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${lang.percentage}%` }} transition={{ duration: 1 }} className="h-full rounded-full" style={{ backgroundColor: lang.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-10 border-border/50 mb-8 overflow-hidden">
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3"><Calendar size={16} className="text-primary" /><h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Activity Grid ({selectedYear})</h4></div>
                        <div className="flex items-center gap-2"><span className="text-[8px] text-muted-foreground uppercase">Less</span>{[0,1,2,3,4].map(l => <div key={l} className={`w-3 h-3 rounded-sm ${CONTRIBUTION_LEVELS[l]}`} />)}<span className="text-[8px] text-muted-foreground uppercase">More</span></div>
                    </div>
                    <div className="overflow-x-auto pb-4 custom-scrollbar">
                        <div className="flex gap-1.5 min-w-max">
                            {Array.from({ length: 53 }).map((_, w) => (
                                <div key={w} className="grid grid-rows-7 gap-1.5">
                                    {Array.from({ length: 7 }).map((_, d) => {
                                        const day = filteredContributions[w * 7 + d];
                                        return (
                                            <div 
                                                key={d} 
                                                className={`w-3.5 h-3.5 rounded-sm transition-transform hover:scale-125 cursor-pointer ${day ? CONTRIBUTION_LEVELS[day.level] : 'bg-muted/10'}`} 
                                                title={day ? `${day.date}: ${day.count} commits` : 'No activity'} 
                                            />
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 glass-card p-10 border-border/50 relative">
                        <div className="flex items-center gap-4 mb-12"><Flame size={20} className="text-primary animate-pulse" /><h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Development Momentum</h4></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="space-y-3"><p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Current Streak</p><div className="flex items-baseline gap-2"><span className="text-7xl font-black text-foreground tracking-tighter">{data.streak.current}</span><span className="text-primary font-black uppercase text-[10px]">Days</span></div></div>
                            <div className="space-y-3 border-l border-border/50 pl-10"><p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Best Streak</p><div className="flex items-baseline gap-2"><span className="text-6xl font-black text-foreground/80 tracking-tighter">{data.streak.best}</span><span className="text-muted-foreground font-black uppercase text-[10px]">Days</span></div></div>
                            <div className="space-y-3 border-l border-border/50 pl-10"><p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Consistency</p><div className="flex items-baseline gap-2"><span className="text-6xl font-black text-foreground/80 tracking-tighter">{Math.min(100, Math.round((data.totalContributions / 365) * 100))}%</span></div></div>
                        </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-10 border-border/50 flex flex-col justify-between group">
                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-primary mb-10">Latest Milestone</h4>
                            <p className="text-3xl font-black text-foreground italic group-hover:text-primary transition-all line-clamp-2">
                                {data.latestRepo.replace(/-/g, ' ')}
                            </p>
                        </div>
                        <div className="mt-10 p-5 bg-primary/5 rounded-xl border border-primary/10">
                            <p className="text-[9px] font-black text-primary uppercase tracking-widest">Live Sync Status</p>
                            <div className="flex items-center gap-2 mt-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <p className="text-xs font-medium text-foreground">Cloud Synchronized</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
