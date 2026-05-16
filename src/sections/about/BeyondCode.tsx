'use client';

export default function BeyondCode() {
    return (
        <section className="py-8 md:py-40 bg-card/30 border-y border-border/50 relative">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center mb-24">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Lifestyle</h2>
                    <h3 className="text-[clamp(2.5rem,10vw,4.5rem)] md:text-[clamp(4.5rem,12vw,6.5rem)] font-black uppercase tracking-tight italic">
                        Beyond <span className="text-shiny inline-block px-4 py-2">Code</span>
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Continuous Learning", desc: "Exploring the bleeding edge of AI-integrated workflows and new frameworks." },
                        { title: "UI/UX Research", desc: "Studying the psychology of user interfaces and modern motion design trends." },
                        { title: "Problem Solving", desc: "Focusing on building real-world solutions that provide tangible impact." }
                    ].map((item, idx) => (
                        <div key={idx} className="glass-card p-12 border-border/50 space-y-6 hover:bg-muted/10 transition-colors">
                            <h4 className="text-xl font-black uppercase tracking-tight text-primary">{item.title}</h4>
                            <p className="text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
