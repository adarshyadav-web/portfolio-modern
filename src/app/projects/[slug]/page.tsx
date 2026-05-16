import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, GitBranch, ExternalLink, Code, Monitor, Lightbulb, Target, Rocket, Shield, Zap, CheckCircle2, ChevronRight, Play } from 'lucide-react'
import { Metadata } from 'next'
import { motion } from 'framer-motion'
import VideoCard from '@/components/video-card'

interface ProjectPageProps {
    params: { slug: string }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const project = projects.find(p => p.slug === params.slug)
    if (!project) return { title: 'Project Not Found' }
    return { title: `${project.title} - Case Study`, description: project.description }
}

export async function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }))
}

export default function ProjectDetail({ params }: ProjectPageProps) {
    const project = projects.find(p => p.slug === params.slug)
    if (!project) notFound()

    return (
        <div className="min-h-screen pt-32 pb-24 bg-background">
            <div className="container mx-auto px-6 max-w-7xl">
                
                {/* 1. Premium Header & Breadcrumbs */}
                <div className="mb-16">
                    <div className="flex justify-center mb-8">
                        <Link href="/projects" className="group inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-[0.4em] text-[10px]">
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Portfolio
                        </Link>
                    </div>
                    
                    <div className="flex flex-col items-center text-center gap-12">
                        <div className="max-w-5xl space-y-8">
                            <div className="flex items-center justify-center gap-4">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                                    {project.category}
                                 </span>
                                 <div className="w-[1px] h-3 bg-border" />
                                 <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Case Study Archive</span>
                            </div>
                            <h1 className="text-[clamp(2.5rem,10vw,4.5rem)] md:text-[clamp(4.5rem,12vw,7rem)] lg:text-[clamp(6rem,15vw,9rem)] font-black tracking-tighter leading-[0.95] md:leading-[0.85] uppercase text-foreground">
                                {project.title}
                            </h1>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-8">
                            {project.github && (
                                <Link href={project.github} target="_blank" className="group relative px-10 py-5 border border-primary text-primary rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground">
                                    <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                                    <span className="relative z-10 flex items-center gap-3">
                                        <GitBranch size={16} /> Code
                                    </span>
                                </Link>
                            )}
                            {project.live && (
                                <Link href={project.live} target="_blank" className="group relative px-10 py-5 border border-primary text-primary rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground">
                                    <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                                    <span className="relative z-10 flex items-center gap-3">
                                        <ExternalLink size={16} /> Live Application
                                    </span>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                {/* 2. Device Mockup Presentation - Item 15 */}
                <div className="relative mb-32 group">
                    <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    
                    {/* MacBook Style Mockup */}
                    <div className="relative mx-auto max-w-5xl">
                        <div className="bg-[#1a1a1a] rounded-t-[2.5rem] p-3 shadow-2xl border border-white/5">
                            <div className="flex gap-1.5 mb-3 px-4">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                            </div>
                            <div className="relative aspect-[16/10] bg-muted rounded-xl overflow-hidden border border-white/10">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="h-4 w-full bg-[#2a2a2a] rounded-b-xl border-x border-b border-white/5 shadow-2xl" />
                        <div className="mx-auto h-2 w-32 bg-[#1a1a1a] rounded-b-2xl shadow-xl" />
                    </div>
                </div>

                {/* Video Walkthrough - Item 1 */}
                {project.videoUrl && (
                    <section className="mb-40">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                            <div className="max-w-xl">
                                <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Interactions</h3>
                                <p className="text-4xl font-black uppercase tracking-tight">Product Walkthrough</p>
                            </div>
                            <p className="text-muted-foreground font-medium max-w-sm">
                                Witness the real-time synchronization and high-performance dashboard flow in action.
                            </p>
                        </div>
                        <VideoCard 
                            videoUrl={project.videoUrl}
                            thumbnail={project.image}
                            title={project.title}
                            className="max-w-5xl mx-auto"
                        />
                    </section>
                )}

                {/* 3. Impact & Performance Metrics - Item 18 */}
                {project.performance && (
                    <section className="mb-40">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {project.performance.map((metric, i) => (
                                <div key={i} className="p-6 md:p-10 rounded-3xl border border-border/40 bg-white dark:bg-card/5 shadow-sm transition-all duration-500 overflow-hidden">
                                    <p className="text-[9px] font-black text-primary uppercase tracking-[0.4em] mb-6">{metric.label}</p>
                                    <h4 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground tracking-[0.1em] uppercase break-words leading-tight">
                                        {metric.value}
                                    </h4>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 4. The Core Narrative */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 mb-40">
                    <div className="lg:col-span-2 space-y-24">
                        {/* Why I Built This - New Section for Client Familiarity */}
                        {project.whyBuilt && (
                            <section>
                                <div className="flex items-center gap-6 mb-10">
                                    <Rocket size={20} className="text-primary" />
                                    <h2 className="text-xl md:text-2xl font-black uppercase tracking-[0.4em] text-foreground">Why I Built This</h2>
                                </div>
                                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium tracking-tight">
                                    {project.whyBuilt}
                                </p>
                            </section>
                        )}

                        {/* Vision */}
                        {project.vision && (
                            <section>
                                <div className="flex items-center gap-6 mb-10">
                                    <Lightbulb size={20} className="text-primary" />
                                    <h2 className="text-xl md:text-2xl font-black uppercase tracking-[0.4em] text-foreground">The Vision</h2>
                                </div>
                                <p className="text-2xl md:text-3xl font-medium text-foreground leading-[1.3] tracking-tight">
                                    {project.vision}
                                </p>
                            </section>
                        )}

                        <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            {/* Challenge */}
                            {project.challenge && (
                                <div className="space-y-6">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Challenge</h3>
                                    <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                                        {project.challenge}
                                    </p>
                                </div>
                            )}
                            {/* Technical Solution */}
                            {project.solution && (
                                <div className="space-y-6">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Solution</h3>
                                    <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                                        {project.solution}
                                    </p>
                                </div>
                            )}
                        </section>

                        {/* Technical Deep Dive */}
                        {project.fullStory && (
                            <section className="space-y-16">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">System Pillars</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    {project.fullStory.map((story, i) => (
                                        <div key={i} className="p-10 rounded-3xl border border-border/40 bg-white dark:bg-card/5 hover:border-primary/20 transition-colors">
                                            <h4 className="text-lg font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-4 text-foreground">
                                                {story.icon === 'shield' && <Shield size={18} className="text-primary" />}
                                                {story.icon === 'zap' && <Zap size={18} className="text-primary" />}
                                                {story.icon === 'scan' && <Monitor size={18} className="text-primary" />}
                                                {story.icon === 'calendar' && <Target size={18} className="text-primary" />}
                                                {story.title}
                                            </h4>
                                            <p className="text-sm text-muted-foreground leading-relaxed font-medium">{story.content}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Architecture Visualization - Item 10 */}
                        {project.architecture && (
                            <section className="space-y-16 pt-24 border-t border-border/50">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Architecture Flow</h3>
                                <div className="relative pl-12 space-y-12">
                                    <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />
                                    {project.architecture.map((step, i) => (
                                        <div key={i} className="relative">
                                            <div className="absolute -left-[53px] top-1.5 w-2.5 h-2.5 bg-primary border border-background" />
                                            <div className="space-y-2">
                                                <span className="text-[9px] font-black text-primary/60 uppercase tracking-[0.4em]">Step 0{i + 1}</span>
                                                <h5 className="text-xl font-black uppercase tracking-[0.1em] text-foreground">{step}</h5>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Sidebar Information */}
                    <aside className="space-y-16">
                        <div className="p-12 rounded-3xl bg-white dark:bg-card/5 border border-border/40 space-y-16">
                            <div>
                                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-8">Stack</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="px-4 py-2 bg-muted/30 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] text-foreground border border-border/20">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="space-y-12">
                                <div>
                                    <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Role</h4>
                                    <p className="text-[11px] font-black text-foreground uppercase tracking-[0.1em]">Lead Full-Stack Architect</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Timeline</h4>
                                    <p className="text-[11px] font-black text-foreground uppercase tracking-[0.1em]">3 Months Development</p>
                                </div>
                            </div>
                        </div>

                        {/* Gallery Sidebar - Item 9 */}
                        {project.gallery && (
                            <div className="space-y-6">
                                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Gallery</h4>
                                <div className="grid grid-cols-1 gap-4">
                                    {project.gallery.slice(1).map((img, i) => (
                                        <div key={i} className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-sm group">
                                            <Image 
                                                src={img} 
                                                alt="Project detail" 
                                                fill 
                                                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>

                {/* 5. Role-Based Ecosystem */}
                {project.roles && (
                    <section className="py-32 border-t border-border/50">
                        <div className="mb-20">
                            <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Orchestration</h2>
                            <p className="text-5xl font-black uppercase tracking-tighter italic">Role-Based <span className="text-primary">Ecosystem</span></p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {project.roles.map((role, i) => (
                                <div key={i} className="group p-12 rounded-[3rem] border border-border/50 bg-white dark:bg-muted/5 hover:border-primary/40 transition-all duration-500">
                                    <h4 className="text-3xl font-black uppercase tracking-tighter mb-8 group-hover:text-primary transition-colors">{role.title}</h4>
                                    <ul className="space-y-4">
                                        {role.features.map((feature, j) => (
                                            <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}
