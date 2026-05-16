'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CircleCheck, CircleAlert, Loader2, Sparkles, Clock, Target, ShieldCheck, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

import { sendEmail } from '@/app/actions/send-email';

const services = [
    "Web Dev",
    "UI/UX",
    "Full-Stack",
    "Mobile",
    "Consult",
    "Other"
];

const formSchema = z.object({
  name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required").min(10, "Valid phone number is required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(1, "Message is required").min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    }
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    setErrorMessage('');
    
    try {
      const formData = new window.FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('phone', data.phone);
      formData.append('service', data.service);
      formData.append('message', data.message);

      const result = await sendEmail(formData);
      
      if (result.success) {
        setStatus('success');
        reset();
        setSelectedService("");
      } else {
        setErrorMessage(result.error || 'Failed to send message.');
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error("Submission error:", error);
      setErrorMessage('An unexpected error occurred. Please try again.');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleServiceSelect = (service: string) => {
      setSelectedService(service);
      setValue('service', service, { shouldValidate: true });
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col h-full">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center"
          >
            <div className="relative mb-10">
                <div className="w-20 h-20 bg-primary/5 rounded-3xl border border-primary/20 flex items-center justify-center mx-auto relative z-10 overflow-hidden group">
                    <CircleCheck className="w-10 h-10 text-primary animate-in zoom-in-50 duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                {/* Decorative Rings */}
                <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute inset-0 border border-primary/30 rounded-full blur-[2px]" 
                />
                <motion.div 
                    animate={{ scale: [1, 1.8, 1], opacity: [0.05, 0.15, 0.05] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                    className="absolute inset-0 border border-primary/20 rounded-full blur-[4px]" 
                />
            </div>

            <div className="space-y-4 mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-[8px] font-black uppercase tracking-[0.3em] text-primary">
                    <ShieldCheck size={10} /> Status: Received & Secured
                </div>
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-foreground leading-tight">
                    Transmission <br /> <span className="text-shiny">Successful</span>
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm font-medium leading-relaxed max-w-sm mx-auto italic">
                    &quot;Your inquiry has been encrypted and archived for immediate review. Expect a comprehensive response within 24 business hours.&quot;
                </p>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-xs mx-auto">
                <button 
                    type="button"
                    className="w-full max-w-xs h-13 md:h-15 py-3 md:py-4 rounded-lg md:rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] relative overflow-hidden transition-all duration-500 border border-primary/20 group mx-auto"
                    onClick={() => setStatus('idle')}
                >
                    <span className="relative z-10 flex items-center justify-center transition-colors duration-500 group-hover:text-primary-foreground">
                        Send New Inquiry <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-500" />
                    </span>
                    <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                </button>
            </div>

            <p className="mt-12 text-[8px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40">
                Reference ID: #PORT-{Math.random().toString(36).substring(7).toUpperCase()}
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 md:space-y-8"
          >
            {/* Service Chips */}
            <div className="space-y-3">
                <label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary ml-1 flex items-center gap-2">
                  Interested In
                </label>
                <div className="flex flex-wrap gap-2">
                    {services.map((service) => (
                        <button
                            key={service}
                            type="button"
                            onClick={() => handleServiceSelect(service)}
                            className={cn(
                                "px-3.5 py-2 rounded-lg border text-[9px] font-bold uppercase tracking-widest transition-all duration-500 flex items-center gap-1.5",
                                selectedService === service 
                                    ? "bg-primary border-primary text-primary-foreground shadow-[0_0_12px_rgba(var(--primary-rgb),0.3)] scale-105" 
                                    : "bg-foreground/[0.03] border-border/50 text-muted-foreground hover:border-primary/20 hover:bg-primary/5"
                            )}
                        >
                            {selectedService === service && <Check size={10} />}
                            {service}
                        </button>
                    ))}
                </div>
                {errors.service && (
                  <p className="text-[9px] text-destructive font-black uppercase tracking-widest ml-1">{errors.service.message}</p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-[9px] font-black uppercase tracking-[0.2em] text-primary ml-1">
                  Full Name
                </label>
                <Input
                  id="name"
                  {...register('name')}
                  placeholder="Enter your name"
                  className={cn(
                    "bg-foreground/[0.03] border-border/50 rounded-lg md:rounded-xl h-11 md:h-13 focus:ring-primary/20 focus:border-primary px-5 md:px-6 transition-all duration-500 text-xs md:text-sm font-medium",
                    errors.name && "border-destructive focus:ring-destructive/20"
                  )}
                />
                {errors.name && (
                  <p className="text-[9px] text-destructive font-black uppercase tracking-widest ml-1">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[9px] font-black uppercase tracking-[0.2em] text-primary ml-1">
                  Email Address
                </label>
                <Input
                  id="email"
                  {...register('email')}
                  placeholder="Enter your email address"
                  className={cn(
                    "bg-foreground/[0.03] border-border/50 rounded-lg md:rounded-xl h-11 md:h-13 focus:ring-primary/20 focus:border-primary px-5 md:px-6 transition-all duration-500 text-xs md:text-sm font-medium",
                    errors.email && "border-destructive focus:ring-destructive/20"
                  )}
                />
                {errors.email && (
                  <p className="text-[9px] text-destructive font-black uppercase tracking-widest ml-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-[9px] font-black uppercase tracking-[0.2em] text-primary ml-1">
                Phone Number
              </label>
              <Input
                id="phone"
                {...register('phone')}
                placeholder="+1 (555) 000-0000"
                className={cn(
                  "bg-foreground/[0.03] border-border/50 rounded-lg md:rounded-xl h-11 md:h-13 focus:ring-primary/20 focus:border-primary px-5 md:px-6 transition-all duration-500 text-xs md:text-sm font-medium",
                  errors.phone && "border-destructive focus:ring-destructive/20"
                )}
              />
              {errors.phone && (
                <p className="text-[9px] text-destructive font-black uppercase tracking-widest ml-1">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-[9px] font-black uppercase tracking-[0.2em] text-primary ml-1">
                Your Message
              </label>
              <Textarea
                id="message"
                {...register('message')}
                placeholder="How can I help you?"
                rows={4}
                className={cn(
                  "bg-foreground/[0.03] border-border/50 rounded-xl md:rounded-2xl resize-none focus:ring-primary/20 focus:border-primary p-5 md:p-6 transition-all duration-500 text-xs md:text-sm font-medium leading-relaxed",
                  errors.message && "border-destructive focus:ring-destructive/20"
                )}
              />
              {errors.message && (
                <p className="text-[9px] text-destructive font-black uppercase tracking-widest ml-1">{errors.message.message}</p>
              )}
            </div>

            <div className="space-y-8">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full h-13 md:h-15 py-3 md:py-4 rounded-lg md:rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] relative overflow-hidden transition-all duration-500 border border-primary/20 group"
              >
                  <span className="relative z-10 flex items-center justify-center transition-colors duration-500 group-hover:text-primary-foreground">
                      {status === 'loading' ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                          <>
                          Send Message
                          <Send className="w-3.5 h-3.5 ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 ease-out" />
                          </>
                      )}
                  </span>
                  <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
              </button>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Clock size={12} />
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">24h Response</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Target size={12} />
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">Consultation</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <ShieldCheck size={12} />
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">Privacy</span>
                  </div>
              </div>
            </div>

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-destructive/5 border border-destructive/20 rounded-xl flex items-center gap-3 text-destructive"
              >
                <CircleAlert className="w-5 h-5" />
                <p className="text-[8px] font-black uppercase tracking-[0.1em]">{errorMessage || "Submission error."}</p>
              </motion.div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
