import { 
    Rocket, 
    Database, 
    Zap, 
    Layout,
    Globe,
    Layers,
    Cpu,
    Cloud,
    Shield,
    Smartphone
} from 'lucide-react';

export const iconMap: { [key: string]: any } = {
    "SaaS Development": Rocket,
    "Backend Architecture": Database,
    "Next.js Ecosystem": Zap,
    "Modern UI/UX": Layout
};

export const techBadges = [
    // Frontend
    { name: "HTML5", icon: "HTML", level: 98 },
    { name: "CSS3", icon: "CSS", level: 95 },
    { name: "JavaScript", icon: "JS", level: 92 },
    { name: "React.js", icon: "⚛️", level: 98 },
    { name: "Next.js", icon: "▲", level: 95 },
    { name: "Tailwind CSS", icon: "🌊", level: 98 },
    { name: "TypeScript", icon: "TS", level: 92 },
    // Backend
    { name: "Node.js", icon: "🟢", level: 92 },
    { name: "Express.js", icon: "EX", level: 94 },
    { name: "REST APIs", icon: "⚙️", level: 96 },
    { name: "MongoDB", icon: "🍃", level: 88 },
    { name: "MySQL", icon: "🐬", level: 82 },
    // Tools
    { name: "Git", icon: "GIT", level: 96 },
    { name: "GitHub", icon: "GH", level: 98 },
    { name: "Postman", icon: "PM", level: 94 },
    { name: "AWS", icon: "☁️", level: 70 },
    { name: "VS Code", icon: "VS", level: 98 }
];

export const skills = [
    {
        title: "Frontend Engineering",
        description: "Architecting high-performance, responsive, and visually stunning user interfaces.",
        skills: [
            { name: "React.js / Next.js", level: 98, levelLabel: "Expert", icon: "SiNextdotjs" },
            { name: "Tailwind CSS", level: 96, levelLabel: "Expert", icon: "SiTailwindcss" },
            { name: "Framer Motion", level: 92, levelLabel: "Advanced", icon: "SiFramer" },
            { name: "TypeScript", level: 90, levelLabel: "Advanced", icon: "SiTypescript" },
            { name: "State Management", level: 88, levelLabel: "Advanced", icon: "SiRedux" },
            { name: "Responsive Design", level: 98, levelLabel: "Expert", icon: "SiResponsive" }
        ]
    },
    {
        title: "Backend Development",
        description: "Building robust, scalable, and secure server-side architectures and APIs.",
        skills: [
            { name: "Node.js / Express", level: 92, levelLabel: "Expert", icon: "SiNodedotjs" },
            { name: "MongoDB / MySQL", level: 88, levelLabel: "Advanced", icon: "SiMongodb" },
            { name: "RESTful APIs", level: 95, levelLabel: "Expert", icon: "SiCode" },
            { name: "Authentication (Auth.js)", level: 90, levelLabel: "Advanced", icon: "SiLock" },
            { name: "Serverless Functions", level: 85, levelLabel: "Advanced", icon: "SiServer" },
            { name: "System Design", level: 82, levelLabel: "Advanced", icon: "SiLayers" }
        ]
    },
    {
        title: "DevOps & Tools",
        description: "Optimizing deployment workflows and maintaining high-availability systems.",
        skills: [
            { name: "Git / GitHub", level: 96, levelLabel: "Expert", icon: "SiGithub" },
            { name: "Vercel / Netlify", level: 95, levelLabel: "Expert", icon: "SiVercel" },
            { name: "AWS Fundamentals", level: 75, levelLabel: "Intermediate", icon: "SiAmazonaws" },
            { name: "Postman / API Testing", level: 94, levelLabel: "Expert", icon: "SiPostman" },
            { name: "CI/CD Pipelines", level: 80, levelLabel: "Advanced", icon: "SiRocket" },
            { name: "Docker Basics", level: 70, levelLabel: "Intermediate", icon: "SiDocker" }
        ]
    }
];
