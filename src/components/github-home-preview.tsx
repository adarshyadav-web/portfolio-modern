'use client';

import { motion } from 'framer-motion';
import { Activity, Code2, GitBranch, Star, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

interface GithubData {
    repos: number;
    stars: number;
    followers: number;
    languages: { name: string; percentage: number; color: string }[];
}

const LANGUAGE_COLORS: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    HTML: '#e34c26',
    CSS: '#563d7c',
    React: '#61dafb',
    Default: '#D4AF37'
};

const GithubIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
);

export default function GithubHomePreview() {
    const githubUsername = 'adarshyadav-web';
    const [data, setData] = useState<GithubData>({
        repos: 0,
        stars: 0,
        followers: 0,
        languages: [],
    });

    useEffect(() => {
        const fetchGithubData = async () => {
            try {
                const userRes = await fetch(`https://api.github.com/users/${githubUsername}`);
                const userData = await userRes.json();
                
                const reposRes = await fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100`);
                const reposData = await reposRes.json();
                
                if (!Array.isArray(reposData)) return;

                const totalStars = reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0);
                
                const langMap: Record<string, number> = {};
                reposData.forEach((repo: any) => {
                    if (repo.language) {
                        langMap[repo.language] = (langMap[repo.language] || 0) + 1;
                    }
                });

                const totalLangs = Object.values(langMap).reduce((a, b) => a + b, 0);
                const sortedLangs = Object.entries(langMap)
                    .map(([name, count]) => ({
                        name,
                        percentage: Math.round((count / totalLangs) * 100),
                        color: LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Default
                    }))
                    .sort((a, b) => b.percentage - a.percentage)
                    .slice(0, 3);

                setData({
                    repos: userData.public_repos || 0,
                    stars: totalStars || 0,
                    followers: userData.followers || 0,
                    languages: sortedLangs,
                });
            } catch (error) {
                console.error('Error fetching GitHub data:', error);
            }
        };

        fetchGithubData();
    }, [githubUsername]);

    return (
        <section className="section-vertical-padding relative overflow-hidden bg-background border-b border-border/50">
            <div className="container-standard relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-8"
                        >
                            Open Source
                        </motion.h2>
                        <motion.h3 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-foreground mb-12 leading-[1.1]"
                        >
                            Active <br /> <span className="text-primary text-luxury-gold inline-block py-1">Contribution</span>
                        </motion.h3>
                        <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-12 max-w-xl">
                            I am highly active in the open-source ecosystem, constantly pushing updates and exploring new technologies. My GitHub reflects my daily commitment to building.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-8 mb-12">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Activity size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Consistency</span>
                                </div>
                                <p className="text-2xl font-black text-foreground italic">99% Active</p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Code2 size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Efficiency</span>
                                </div>
                                <p className="text-2xl font-black text-foreground italic">Clean Code</p>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                        >
                            <a 
                                href="/about#github-stats"
                                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-black text-[10px] uppercase tracking-[0.2em] overflow-hidden transition-all duration-500 hover:scale-105"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Deep Dive into Metrics <Activity size={14} className="group-hover:animate-pulse" />
                                </span>
                            </a>
                        </motion.div>
                    </div>

                    <div className="relative group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                        />
                        <div className="relative space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="glass-card p-8 md:p-10 border-border/50"
                            >
                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60 mb-8">Core Statistics</p>
                                <div className="grid grid-cols-3 gap-8">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-primary">
                                            <GitBranch size={12} />
                                            <span className="text-[8px] font-bold uppercase tracking-widest">Repos</span>
                                        </div>
                                        <p className="text-3xl font-black text-foreground">{data.repos}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-primary">
                                            <Star size={12} />
                                            <span className="text-[8px] font-bold uppercase tracking-widest">Stars</span>
                                        </div>
                                        <p className="text-3xl font-black text-foreground">{data.stars}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-primary">
                                            <Users size={12} />
                                            <span className="text-[8px] font-bold uppercase tracking-widest">Followers</span>
                                        </div>
                                        <p className="text-3xl font-black text-foreground">{data.followers}</p>
                                    </div>
                                </div>
                            </motion.div>
                            
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="glass-card p-8 md:p-10 border-border/50"
                            >
                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60 mb-8">Top Languages</p>
                                <div className="space-y-6">
                                    {data.languages.map((lang, i) => (
                                        <div key={lang.name} className="space-y-2">
                                            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-foreground">
                                                <span>{lang.name}</span>
                                                <span className="text-muted-foreground">{lang.percentage}%</span>
                                            </div>
                                            <div className="h-1 bg-muted/20 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${lang.percentage}%` }}
                                                    transition={{ duration: 1, delay: i * 0.1 }}
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: lang.color }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Background Icon */}
            <GithubIcon className="absolute -top-24 -left-24 w-96 h-96 text-primary/[0.03] rotate-12 pointer-events-none" />
        </section>
    );
}
