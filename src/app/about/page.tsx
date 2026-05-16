'use client';

import ExperienceTimeline from '@/components/experience-timeline';
import GrowthJourney from '@/components/growth-journey';
import GithubStats from '@/components/github-stats';
import ParallaxImage from '@/components/parallax-image';

// Sections
import AboutHero from '@/sections/about/AboutHero';
import AboutStats from '@/sections/about/AboutStats';
import AboutPhilosophy from '@/sections/about/AboutPhilosophy';
import ProfessionalImpact from '@/sections/about/ProfessionalImpact';
import InternshipCTA from '@/sections/about/InternshipCTA';
import TechArsenal from '@/components/tech-arsenal';
import BeyondCode from '@/sections/about/BeyondCode';
import FinalCTA from '@/sections/about/FinalCTA';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Persistent Background Portrait Layer */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <ParallaxImage 
                    src="/images/professional.png" 
                    alt="Adarsh Kumar Yadav" 
                    className="w-full h-full -translate-y-[10%]"
                    opacity={0.15}
                    variant="background"
                />
            </div>

            <AboutHero />
            <AboutStats />
            <AboutPhilosophy />
            <ProfessionalImpact />
            <InternshipCTA />
            <TechArsenal />
            <GrowthJourney />
            <BeyondCode />

            <section className="py-32">
                <div className="container mx-auto px-6 max-w-7xl">
                    <ExperienceTimeline />
                </div>
            </section>

            <GithubStats />
            <FinalCTA />
        </div>
    );
}
