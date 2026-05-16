'use client';

import { motion } from "framer-motion";
import ContactForm from "@/components/contact-form";
import { contactInfo, socialLinks } from "@/data/contact-data";

export default function ContactGrid() {
    return (
        <div className="container-standard pb-16 sm:pb-24 md:pb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Info Sidebar */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="lg:col-span-5"
                >
                    <div className="glass-card p-6 md:p-10 space-y-10 border-border/50 relative overflow-hidden h-full">
                        {/* Background Glow */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px]" />
                        
                        <div className="space-y-6 relative z-10">
                            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter text-foreground leading-tight">Contact <br /> Information</h3>
                            <div className="w-10 h-1 bg-primary/30" />
                        </div>
                        
                        <div className="space-y-6 relative z-10">
                            {contactInfo.map((info) => (
                                <motion.a 
                                    key={info.label} 
                                    href={info.href}
                                    whileHover={{ x: 8 }}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="w-12 h-12 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                                        <info.icon size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">{info.label}</p>
                                        <p className={`text-sm md:text-base font-black text-foreground ${info.color} transition-colors duration-300`}>{info.value}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        <div className="pt-12 border-t border-border/50 relative z-10 mt-auto">
                            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-6">Social Networks</p>
                            <div className="flex flex-wrap gap-5">
                                {socialLinks.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`w-12 h-12 bg-muted/10 border border-border/50 rounded-xl flex items-center justify-center text-muted-foreground ${social.color} hover:text-white transition-all duration-500`}
                                        title={social.label}
                                    >
                                        <social.icon size={20} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Form Area */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="lg:col-span-7"
                >
                    <div className="glass-card p-6 md:p-10 border-border/50 h-full relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                        <ContactForm />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
