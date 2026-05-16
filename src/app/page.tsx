"use client"

import Hero3D from "@/components/hero-3d";
import CurrentlyBuilding from "@/components/currently-building";
import Testimonials from "@/components/testimonials";
import GithubHomePreview from "@/components/github-home-preview";
import ParallaxImage from "@/components/parallax-image";

// Sections
import HomeAbout from "@/sections/home/HomeAbout";
import HomeSkills from "@/sections/home/HomeSkills";
import HomeExperience from "@/sections/home/HomeExperience";
import HomeProjects from "@/sections/home/HomeProjects";
import HomeCertifications from "@/sections/home/HomeCertifications";
import HomeCTA from "@/sections/home/HomeCTA";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 sm:gap-20 md:gap-24">
      {/* Hero Section */}
      <section className="relative h-screen">
        <Hero3D />
      </section>

      {/* Persistent Background Portrait Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden touch-none">
        <div className="absolute inset-0 max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <ParallaxImage 
              src="/images/adarsh-home.png" 
              alt="Adarsh Kumar Yadav" 
              className="w-full h-full object-cover"
              opacity={0.12}
              variant="background"
          />
        </div>
      </div>

      <HomeAbout />
      <HomeSkills />
      <GithubHomePreview />
      <HomeExperience />
      <CurrentlyBuilding />
      <HomeProjects />
      <Testimonials />
      <HomeCertifications />
      <HomeCTA />
    </div>
  );
}
