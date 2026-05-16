'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        name: "Yogakshiva Studio",
        role: "Client Project",
        content: "Adarsh transformed our vision into a stunning digital reality. The website is not only beautiful but also remarkably fast and user-friendly. Our studio inquiries have significantly increased since the launch.",
        stars: 5
    },
    {
        name: "Saas Platform Lead",
        role: "Collaborator",
        content: "An exceptional developer who understands both the technical and aesthetic sides of a project. His attention to detail in building complex SaaS components is impressive.",
        stars: 5
    },
    {
        name: "Open Source Contributor",
        role: "Peer Review",
        content: "Clean code, robust architecture, and a keen eye for premium UI. Adarsh is a developer who truly cares about the quality of the products he builds.",
        stars: 5
    }
];

export default function Testimonials() {
    return (
        <section className="section-vertical-padding relative overflow-hidden bg-background">
            <div className="container-standard relative z-10">
                <div className="text-center mb-24">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6"
                    >
                        Success Stories
                    </motion.h2>
                    <motion.h3 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-[clamp(2.2rem,11vw,4rem)] md:text-[clamp(4rem,12vw,6rem)] lg:text-[clamp(5rem,15vw,8rem)] font-black uppercase tracking-tighter text-foreground"
                    >
                        Client <span className="text-primary">Feedback</span>
                    </motion.h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-6 md:p-12 border-border/50 flex flex-col justify-between group hover:border-primary/40 transition-all duration-700"
                        >
                            <div>
                                <div className="flex items-center gap-1 mb-4 md:mb-8">
                                    {[...Array(testimonial.stars)].map((_, i) => (
                                        <Star key={i} size={12} className="fill-primary text-primary md:w-[14px]" />
                                    ))}
                                </div>
                                <Quote className="text-primary/20 w-8 h-8 md:w-12 md:h-12 mb-4 md:mb-6 group-hover:text-primary/40 transition-colors duration-500" />
                                <p className="text-sm md:text-lg text-foreground font-medium leading-relaxed italic mb-8 md:mb-12">
                                    &quot;{testimonial.content}&quot;
                                </p>
                            </div>
                            
                            <div className="flex items-center gap-4 border-t border-border/50 pt-4 md:pt-8 mt-auto">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-lg md:text-xl">
                                    {testimonial.name[0]}
                                </div>
                                <div>
                                    <h4 className="text-sm md:text-base font-black uppercase tracking-tight text-foreground">{testimonial.name}</h4>
                                    <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        </section>
    );
}
