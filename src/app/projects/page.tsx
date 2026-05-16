'use client';

import { projects } from '@/data/projects';
import FeaturedProject from '@/components/featured-project';

// Sections
import ProjectsHero from '@/sections/projects/ProjectsHero';
import ProjectArchive from '@/sections/projects/ProjectArchive';

export default function ProjectsPage() {
    const featuredProject = projects.find(p => p.slug === 'saas-scheduler');

    return (
        <div className="min-h-screen bg-background">
            <ProjectsHero />

            {/* Featured Section */}
            {featuredProject && <FeaturedProject project={featuredProject} />}

            <ProjectArchive />
        </div>
    );
}
