'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar, Clock } from 'lucide-react'
import BackgroundText from '@/components/background-text'

const blogPosts = [
    {
        slug: 'building-mern-ecommerce',
        title: 'Building Production-Ready MERN E-Commerce Platform',
        excerpt: 'Complete guide to building scalable e-commerce with Next.js 14, Stripe payments, and advanced admin dashboard.',
        date: '2024-04-15',
        readTime: '12 min'
    },
    {
        slug: 'realtime-chat-socketio',
        title: 'Real-Time Chat App with Socket.io and MERN Stack',
        excerpt: 'Implementing real-time messaging, typing indicators, and file sharing with Socket.io in production.',
        date: '2024-03-28',
        readTime: '10 min'
    },
    {
        slug: 'nextjs-app-router-guide',
        title: 'Next.js App Router: Complete Migration Guide',
        excerpt: 'From Pages Router to App Router - everything you need to know for production apps.',
        date: '2024-03-10',
        readTime: '8 min'
    }
]

export default function Blog() {
    return (
        <div className="min-h-screen bg-background">
            <section className="relative pt-40 pb-16 overflow-hidden">
                <BackgroundText />
                <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-5xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6 uppercase tracking-tighter">
                            Development <span className="text-primary">Blog</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                            Sharing knowledge on MERN stack, Next.js, performance optimization, and modern web development.
                        </p>
                    </motion.div>
                </div>
            </section>
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <Link href={`/blog/${post.slug}`} className="block">
                                <div className="aspect-video rounded-3xl bg-gradient-to-br from-muted to-card overflow-hidden mb-6 group-hover:scale-[1.02] transition-transform duration-500">
                                    <div className="h-full w-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                        <span className="text-6xl opacity-20">📱</span>
                                    </div>
                                </div>
                                <h2 className="text-3xl font-bold mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2 uppercase tracking-tighter">
                                    {post.title}
                                </h2>
                                <p className="text-lg text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
                                    <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px]">
                                        <Calendar size={14} />
                                        <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px]">
                                        <Clock size={14} />
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[10px] text-primary group-hover:translate-x-2 transition-transform duration-500">
                                    Read Article
                                    <ArrowUpRight size={16} />
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-24 pt-24 border-t border-border/50"
                >
                    <Link
                        href="/projects"
                        className="group relative inline-block px-12 md:px-20 py-5 md:py-6 border border-primary text-primary rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.4em] overflow-hidden transition-all duration-500 hover:text-primary-foreground"
                    >
                        <span className="absolute inset-0 bg-primary translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        <span className="relative z-10 flex items-center gap-2">
                            Explore More Projects <ArrowUpRight size={18} />
                        </span>
                    </Link>
                </motion.div>

            </div>
        </div>
    )
}
