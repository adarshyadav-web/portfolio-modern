"use client";

import SkillsPreview from "@/components/skills-preview";
import TechArsenal from "@/components/tech-arsenal";

// Sections
import SkillsHero from "@/sections/skills/SkillsHero";
import SkillsCTA from "@/sections/skills/SkillsCTA";

export default function SkillsPage() {
    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
            </div>

            <SkillsHero />

            <div className="max-w-7xl mx-auto px-6 relative z-10 pb-40 space-y-40">
                <TechArsenal 
                    showTitle={true} 
                    showFooterLink={false} 
                    className="py-0" 
                />
                
                <SkillsPreview />
                
                <SkillsCTA />
            </div>
        </div>
    );
}
