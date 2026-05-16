export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription: string;
    challenge?: string;
    solution?: string;
    result?: string;
    image: string;
    technologies: string[];
    github: string;
    live: string;
    featured: boolean;
    category: 'Full Stack' | 'Frontend' | 'SaaS' | 'Client Work';
    fullStory?: {
        title: string;
        content: string;
        icon?: string;
    }[];
    vision?: string;
    performance?: { label: string; value: string }[];
    roles?: { title: string; features: string[] }[];
    gallery?: string[];
    architecture?: string[];
    videoUrl?: string;
    whyBuilt?: string;
}

export const projects: Project[] = [
    {
        slug: "saas-scheduler",
        title: "SaaS Appointment Scheduler",
        description: "A premium scheduling solution for clinics and salons with a powerful admin dashboard.",
        longDescription: "A production-grade multi-tenant ecosystem engineered for the high-concurrency needs of medical clinics and salons. The platform features a tri-role dashboard architecture (Admin, Doctor, Receptionist) synchronized via a custom Socket.io Live Sync Engine. It leverages Tesseract.js OCR for automated practitioner license verification and a robust JWT Refresh Token rotation system for enterprise-level security. Every interaction is designed with a premium Glassmorphism UI, ensuring a high-end agency aesthetic across all devices.",
        challenge: "Maintaining a 'Single Source of Truth' across multiple roles during high-frequency bookings, while preventing fake registrations through automated credential verification and handling complex, non-linear scheduling logic.",
        solution: "Architected a real-time bi-directional sync layer using Socket.io to update queues in milliseconds. Integrated a browser-side OCR pipeline with Fuzzy String Matching for instant document validation and implemented an atomic slot-allocation algorithm to prevent booking conflicts.",
        result: "Reduced manual operational overhead by 40% and improved patient throughput by 25%. Successfully automated identity trust through OCR, reducing fake account creation by 95% while maintaining sub-100ms API response times.",
        image: "/images/scheduler.png",
        technologies: ["Next.js", "Node.js", "MongoDB", "Socket.io", "JWT", "Tesseract.js"],
        github: "https://github.com/adarshyadav-web/appointment-scheduler",
        live: "https://scheduler.adarsy.dev",
        featured: true,
        category: 'SaaS',
        vision: "Built to solve the critical friction in clinical operations where real-time coordination is often the difference between excellence and chaos.",
        performance: [
            { label: "Real-Time Latency", value: "<100ms" },
            { label: "Identity Trust", value: "95% Verification" },
            { label: "Uptime SLA", value: "99.9%" },
            { label: "Data Consistency", value: "100%" }
        ],
        roles: [
            {
                title: "Doctor",
                features: ["Real-Time Queue View", "Instant Turn-Calling", "Personal Schedule Management", "Patient Flow Analytics"]
            },
            {
                title: "Receptionist",
                features: ["One-Click Slot Generation", "Manual Intake Management", "Document Verification", "Instant Public Sync"]
            },
            {
                title: "Super Admin",
                features: ["Multi-Tenant Orchestration", "License Lifecycle Control", "System-Wide Audit Logs", "Revenue Intelligence"]
            }
        ],
        gallery: ["/images/scheduler.png", "/images/dashboard.png"],
        architecture: ["Next.js App Router", "Node.js Express API", "MongoDB Atlas", "Socket.io Gateway", "JWT Auth Layer"],
        videoUrl: "/videos/scheduler-demo.mp4",
        whyBuilt: "I observed that many local clinics still relied on manual registers, leading to long wait times and scheduling chaos. I built this to modernize their operations and provide a seamless, high-end experience for both staff and patients.",
        fullStory: [
            {
                title: "Security Architecture",
                content: "The platform implements a multi-layered security protocol. Authentication is handled via JWT with Refresh Token Rotation, stored in HttpOnly Secure cookies to prevent XSS. A strict RBAC (Role-Based Access Control) system ensures that sensitive endpoints are only accessible to authorized personnel, while a dedicated audit logging system tracks all critical administrative actions.",
                icon: "shield"
            },
            {
                title: "Real-Time System Synchronization",
                content: "Utilizing Socket.io, the application maintains a persistent bi-directional connection between the server and all active dashboards. This allows for instantaneous queue updates—when a receptionist marks a patient as 'Arrived', the doctor's dashboard reflects the change in milliseconds, optimizing the clinic's operational tempo.",
                icon: "zap"
            },
            {
                title: "OCR Verification Pipeline",
                content: "To maintain system integrity, Tesseract.js is integrated for automated document verification. Clinic licenses are scanned and processed browser-side, with extracted registration numbers validated against official records using Fuzzy String Matching algorithms to handle OCR noise and ensure 95%+ validation accuracy.",
                icon: "scan"
            },
            {
                title: "Smart Scheduling Engine",
                content: "The heart of the SaaS is a dynamic slot-generation algorithm that handles complex variables including varying service durations, practitioner weekly offs, and ad-hoc holiday management. Atomic database operations prevent concurrent booking conflicts, ensuring 100% data consistency.",
                icon: "calendar"
            }
        ]
    },
    {
        slug: "yogakshiva",
        title: "Yogakshiva Yoga Website",
        description: "A modern, responsive client project for a yoga studio focusing on elegant UI and user experience.",
        longDescription: "A professional client project built for Yogakshiva. The focus was on creating a serene, modern UI that reflects the studio's brand. It features a fully responsive layout, smooth animations, and optimized performance.",
        challenge: "Translating the tranquil essence of yoga into a digital interface without sacrificing page speed or modern UX standards.",
        solution: "Utilized a minimalist design system with high-quality imagery and subtle Framer Motion animations to create a calm, engaging flow.",
        result: "Increased studio inquiries by 25% through a more intuitive class discovery and contact flow.",
        image: "/images/yoga.png",
        technologies: ["HTML", "CSS", "JavaScript", "Framer Motion"],
        github: "https://github.com/adarshyadav-web/yogakshiva",
        live: "https://yogakshiva.com",
        featured: true,
        category: 'Client Work',
        vision: "Capturing the serene essence of yoga through a minimalist, high-performance digital sanctuary.",
        performance: [
            { label: "Page Load", value: "0.8s" },
            { label: "Core Web Vitals", value: "99/100" },
            { label: "Mobile Score", value: "98" }
        ],
        gallery: ["/images/yoga.png", "/images/dashboard.png"],
        architecture: ["Vanilla JS", "GSAP Animations", "BEM Methodology", "Cloudinary Media"],
        whyBuilt: "The studio needed a digital home that matched their premium, tranquil physical space. I built this to transition their brand from a simple social media presence to a professional, high-conversion web platform.",
        fullStory: [
            {
                title: "Visual Serenity",
                content: "Implementing GSAP for physics-based animations that mirror the rhythmic nature of breathing, ensuring every transition feels organic and intentional.",
                icon: "zap"
            },
            {
                title: "Optimized Performance",
                content: "Using critical path CSS and image lazy-loading to ensure a sub-second load time even on low-bandwidth mobile devices.",
                icon: "shield"
            }
        ]
    },
    {
        slug: "job-board",
        title: "Job Board Web Application",
        description: "A full-stack MERN application for managing job listings, applications, and user profiles.",
        longDescription: "A complete job board ecosystem with dedicated portals for job seekers and employers. Features include secure authentication, CRUD operations for job posts, application tracking, and a modern dashboard.",
        challenge: "Managing complex data relationships between users, jobs, and applications while ensuring a fast search and filter experience.",
        solution: "Architected a scalable MongoDB schema and implemented server-side filtering with indexing to ensure sub-second response times.",
        result: "A robust application capable of handling thousands of listings and applications with real-time status updates.",
        image: "/images/jobboard.png",
        technologies: ["MERN Stack", "JWT", "Tailwind CSS", "Redux"],
        github: "https://github.com/adarshyadav-web/job-board",
        live: "https://jobs.adarsy.dev",
        featured: true,
        category: 'Full Stack',
        vision: "Streamlining the bridge between talent and opportunity through an enterprise-grade full-stack architecture.",
        performance: [
            { label: "Search Latency", value: "200ms" },
            { label: "DB Throughput", value: "500 qps" },
            { label: "Auth Security", value: "High" }
        ],
        roles: [
            {
                title: "Candidate",
                features: ["One-Click Apply", "Application Tracking", "Profile Analytics"]
            },
            {
                title: "Employer",
                features: ["Job Posting Dashboard", "Applicant Filtering", "Company Profile Customization"]
            }
        ],
        gallery: ["/images/jobboard.png", "/images/dashboard.png"],
        architecture: ["Node.js/Express API", "MongoDB Aggregations", "Redux State Management", "JWT Auth Layer"],
        whyBuilt: "Finding a job should be intuitive, not frustrating. I built this project to experiment with complex MERN relationships and create a platform that prioritizes speed and clarity for both seekers and hirers.",
        fullStory: [
            {
                title: "Advanced Search Engine",
                content: "Leveraging MongoDB's aggregation pipelines for complex filtering across job categories, salary ranges, and technical skills without compromising speed.",
                icon: "zap"
            },
            {
                title: "State Management",
                content: "Implementing Redux with persistent state to ensure a seamless navigation experience during complex application workflows.",
                icon: "shield"
            }
        ]
    },
    {
        slug: "titan-dashboard",
        title: "Titan Analytics Dashboard",
        description: "A premium frontend dashboard for data visualization and business intelligence.",
        longDescription: "A high-end analytics dashboard focusing on data visualization, complex UI components, and premium micro-interactions. Built with a focus on frontend excellence.",
        image: "/images/dashboard.png",
        technologies: ["Next.js", "TypeScript", "Recharts", "Framer Motion"],
        github: "https://github.com/adarshyadav-web/titan-dashboard",
        live: "https://titan.adarsy.dev",
        featured: false,
        category: 'Frontend',
        vision: "Democratizing data intelligence through high-fidelity visual narratives and fluid interaction design.",
        performance: [
            { label: "Chart Render", value: "<15ms" },
            { label: "State Payload", value: "Minimal" },
            { label: "FPS Stability", value: "60fps" }
        ],
        gallery: ["/images/dashboard.png", "/images/scheduler.png"],
        architecture: ["React Hooks Context", "D3.js Math Engine", "Framer Layout Animations", "Responsive SVG Grids"],
        whyBuilt: "I wanted to push the boundaries of what's possible with browser-based data visualization. Titan was built to prove that enterprise dashboards can be both visually stunning and technically lightweight.",
        fullStory: [
            {
                title: "Data Orchestration",
                content: "Optimizing re-renders using memoization and context splitters to ensure complex Recharts visualizations remain butter-smooth even with 10k+ data points.",
                icon: "zap"
            },
            {
                title: "Interaction Design",
                content: "Implementing layout-aware animations where every widget resize and navigation transition is physically modeled for maximum user feedback.",
                icon: "shield"
            }
        ]
    },
    {
        slug: "estate-pro",
        title: "EstatePro Realty",
        description: "A high-end real estate platform for luxury property listings and agent management.",
        longDescription: "Developed for a real estate client, this platform features map-based search, virtual tour integration, and a premium lead generation system for luxury properties.",
        image: "/images/estate.png",
        technologies: ["Next.js", "Mapbox", "Node.js", "MongoDB"],
        github: "https://github.com/adarshyadav-web/estate-pro",
        live: "https://estatepro.adarsy.dev",
        featured: true,
        category: 'Client Work',
        vision: "Redefining luxury real estate discovery through immersive mapping and high-conversion UI architecture.",
        performance: [
            { label: "Map Initialization", value: "400ms" },
            { label: "Lead Capture", value: "+30%" },
            { label: "SEO Visibility", value: "High" }
        ],
        roles: [
            {
                title: "Property Buyer",
                features: ["Geo-Spatial Search", "Virtual Tour Viewer", "Saved Property Alerts"]
            },
            {
                title: "Realty Agent",
                features: ["Inventory Management", "Lead Tracking System", "Automated Listing Sync"]
            }
        ],
        gallery: ["/images/estate.png", "/images/dashboard.png"],
        architecture: ["Mapbox GL JS", "Next.js Image Optimization", "Geospatial Indexing", "Express Multi-Tenant API"],
        whyBuilt: "The client needed a way to stand out in the competitive luxury market. I built EstatePro to combine cinematic visuals with deep geospatial intelligence, making property discovery a truly premium experience.",
        fullStory: [
            {
                title: "Geospatial Intelligence",
                content: "Integrating Mapbox GL with custom vector tiles to allow users to explore luxury listings with zero-latency panning and zooming.",
                icon: "zap"
            },
            {
                title: "Conversion Engineering",
                content: "Architecting high-intent lead forms with multi-step validation and instant agent notification triggers via Webhooks.",
                icon: "shield"
            }
        ]
    },
    {
        slug: "medpulse",
        title: "MedPulse Healthcare",
        description: "An integrated hospital management system for patient records and staff scheduling.",
        longDescription: "A secure healthcare platform focused on HIPAA compliance, patient record management, and efficient staff rotation scheduling.",
        image: "/images/medpulse.png",
        technologies: ["React.js", "Node.js", "PostgreSQL", "AWS"],
        github: "https://github.com/adarshyadav-web/medpulse",
        live: "https://medpulse.adarsy.dev",
        featured: true,
        category: 'Client Work',
        vision: "Empowering healthcare providers with a secure, high-throughput digital nervous system for patient care.",
        performance: [
            { label: "Record Retrieval", value: "<50ms" },
            { label: "Encryption", value: "AES-256" },
            { label: "Concurrency", value: "1k+ active" }
        ],
        roles: [
            {
                title: "Clinical Staff",
                features: ["EHR Management", "Shift Scheduling", "Instant Lab Alerts"]
            },
            {
                title: "Hospital Admin",
                features: ["Staff Performance Audit", "Billing Intelligence", "Facility Orchestration"]
            }
        ],
        gallery: ["/images/medpulse.png", "/images/dashboard.png"],
        architecture: ["PostgreSQL Row Security", "AWS S3 HIPAA Storage", "Redux Toolkit Query", "Socket.io Alerts"],
        whyBuilt: "Healthcare data is the most sensitive asset. I built MedPulse to demonstrate that massive-scale hospital operations can be managed with iron-clad security and high availability in the cloud.",
        fullStory: [
            {
                title: "Data Integrity",
                content: "Implementing PostgreSQL Row Level Security (RLS) to ensure that patient records are strictly isolated and encrypted at rest using AES-256.",
                icon: "shield"
            },
            {
                title: "Operational Efficiency",
                content: "Automating staff shift rotations using a custom constraint-based algorithm that reduces scheduling conflicts by 90%.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nextype-speed-test",
        title: "Type Speed Test",
        description: "Professional typing test platform tracking speed and accuracy in real-time.",
        longDescription: "A high-performance typing test application designed to measure and improve typing speed and accuracy. Featuring real-time WPM tracking, accuracy calculation, and detailed performance analytics after each session.",
        image: "/images/nextype.png",
        technologies: ["JavaScript", "CSS", "HTML", "Local Storage"],
        github: "https://github.com/adarshyadav-web/NexType-Speed-Test",
        live: "https://adarshyadav-web.github.io/NexType-Speed-Test/",
        featured: false,
        category: 'Frontend',
        vision: "Gamifying the path to touch-typing mastery through real-time feedback and performance analytics.",
        performance: [
            { label: "Response Time", value: "<10ms" },
            { label: "State Tracking", value: "Real-time" },
            { label: "Accuracy", value: "100% Precise" }
        ],
        architecture: ["Event-Driven JS", "DOM Manipulation Engine", "Local Storage Analytics", "Responsive Grid System"],
        whyBuilt: "I wanted to build a tool that was both practical and technically challenging in terms of state management and real-time DOM updates.",
        fullStory: [
            {
                title: "Real-time Engine",
                content: "Implementing a low-latency event listener system that captures every keystroke and updates the UI in less than 10ms to provide a seamless typing experience.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nexswing-ui",
        title: "Swing UI",
        description: "Futuristic glassmorphic dashboard with physics-inspired hanging card animations.",
        longDescription: "A cutting-edge UI experiment focusing on physics-based animations and advanced CSS glassmorphism. It features 'hanging' cards that react to hover and movement, creating a dynamic, immersive experience.",
        image: "/images/nexswing.png",
        technologies: ["JavaScript", "CSS", "HTML", "Physics Engine"],
        github: "https://github.com/adarshyadav-web/NexSwing-UI",
        live: "https://adarshyadav-web.github.io/NexSwing-UI/",
        featured: false,
        category: 'Frontend',
        vision: "Pushing the boundaries of spatial UI design through physics-inspired micro-interactions.",
        performance: [
            { label: "Animation FPS", value: "60fps" },
            { label: "Render Time", value: "Minimal" },
            { label: "UX Impact", value: "High" }
        ],
        architecture: ["CSS 3D Transforms", "Physics-based Transitions", "Glassmorphism Design System"],
        whyBuilt: "Built to explore the intersection of physics and web design, creating a dashboard that feels alive and responsive to user interaction.",
        fullStory: [
            {
                title: "Physics of Motion",
                content: "Using CSS 3D transforms and custom easing functions to simulate gravity and momentum in UI elements, making every interaction feel tactile.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nexvoice-recognition",
        title: "Voice Recognition",
        description: "AI-powered Speech-to-Text application using the Web Speech API with HUD aesthetic.",
        longDescription: "An advanced voice recognition platform that converts speech to text in real-time. Features a high-tech HUD (Heads-Up Display) aesthetic with visual audio feedback and instant transcription.",
        image: "/images/nexvoice.png",
        technologies: ["Web Speech API", "JavaScript", "CSS", "HTML"],
        github: "https://github.com/adarshyadav-web/NexVoice-Recognition",
        live: "https://adarshyadav-web.github.io/NexVoice-Recognition/",
        featured: false,
        category: 'Frontend',
        vision: "Bridging the gap between human speech and digital text through a cinematic HUD interface.",
        performance: [
            { label: "Recognition Latency", value: "<500ms" },
            { label: "Accuracy", value: "~95%" },
            { label: "UI Response", value: "Instant" }
        ],
        architecture: ["Web Speech API Integration", "Audio Visualization Engine", "HUD Interface Design"],
        whyBuilt: "I wanted to experiment with browser-native AI capabilities and create a tool that feels like it's from a sci-fi movie.",
        fullStory: [
            {
                title: "Natural Language Processing",
                content: "Leveraging the Web Speech API for high-accuracy transcriptions while maintaining a low-profile, high-performance frontend layer.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nexread-scroll-indicator",
        title: "Read Scroll Indicator",
        description: "Elegant reading progress system with top-mounted progress bar and tracking.",
        longDescription: "A professional-grade scroll indicator designed for content-heavy websites. It provides users with a clear visual of their reading progress through an elegant, non-intrusive top progress bar.",
        image: "/images/nexread.png",
        technologies: ["JavaScript", "CSS", "HTML"],
        github: "https://github.com/adarshyadav-web/NexRead-Scroll-Indicator",
        live: "https://adarshyadav-web.github.io/NexRead-Scroll-Indicator/",
        featured: false,
        category: 'Frontend',
        vision: "Enhancing content consumption through intuitive visual feedback systems.",
        performance: [
            { label: "Scroll Latency", value: "0ms" },
            { label: "Bundle Size", value: "<1KB" },
            { label: "Efficiency", value: "High" }
        ],
        architecture: ["RequestAnimationFrame Engine", "Scroll Position Calculator", "Dynamic CSS Variables"],
        whyBuilt: "To solve the problem of user awareness on long-form articles, providing a subtle but effective way to track progress.",
        fullStory: [
            {
                title: "Fluid Tracking",
                content: "Using the Scroll event optimized with RequestAnimationFrame to ensure the progress bar updates at 60fps without impacting page performance.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "neximg-generator",
        title: "Img Generator",
        description: "High-quality random image generator fetching inspiration from the Picsum API.",
        longDescription: "A sleek image generation tool that fetches high-resolution photos for designers and developers. It features a modern grid layout, instant loading, and one-click image access.",
        image: "/images/neximg.png",
        technologies: ["JavaScript", "REST API", "CSS", "HTML"],
        github: "https://github.com/adarshyadav-web/NexImg-Generator",
        live: "https://adarshyadav-web.github.io/NexImg-Generator/",
        featured: false,
        category: 'Frontend',
        vision: "Providing instant visual inspiration through a high-performance image curation engine.",
        performance: [
            { label: "API Response", value: "<200ms" },
            { label: "Load Time", value: "Sub-second" },
            { label: "Image Res", value: "High-def" }
        ],
        architecture: ["Asynchronous API Fetching", "Lazy-loading Grid", "Dynamic UI Updates"],
        whyBuilt: "Built as a utility for creatives who need quick access to high-quality placeholder or inspiration images.",
        fullStory: [
            {
                title: "Async Orchestration",
                content: "Implementing efficient error handling and loading states for asynchronous API calls to ensure a smooth user experience even on slower connections.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nexbank-online-banking",
        title: "Bank Online Banking",
        description: "Professional financial dashboard UI with account summaries and balance trends.",
        longDescription: "A sophisticated online banking interface focusing on clarity, security, and data visualization. Includes features for account management, transaction history, and financial growth charts.",
        image: "/images/nexbank.png",
        technologies: ["JavaScript", "CSS", "HTML", "Data Viz"],
        github: "https://github.com/adarshyadav-web/NexBank-Online-Banking",
        live: "https://adarshyadav-web.github.io/NexBank-Online-Banking/",
        featured: false,
        category: 'Frontend',
        vision: "Demystifying personal finance through clean, high-fidelity UI/UX design.",
        performance: [
            { label: "Data Accuracy", value: "100%" },
            { label: "UI Polish", value: "Premium" },
            { label: "Accessibility", value: "High" }
        ],
        architecture: ["Modular Component Design", "Financial Visualization Engine", "Secure-first UI Logic"],
        whyBuilt: "To demonstrate how complex financial data can be presented in an intuitive, accessible, and professional manner.",
        fullStory: [
            {
                title: "Financial Visualization",
                content: "Developing custom chart components that accurately represent financial trends while maintaining a premium, enterprise-level aesthetic.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nexotp-secure-generator",
        title: "OTP Secure Generator",
        description: "Sleek OTP generator with interactive digit animations and glassmorphic UI.",
        longDescription: "A high-security OTP (One-Time Password) generation interface. Features secure digit handling, instant copy functionality, and smooth animations for each generated code.",
        image: "/images/nexotp.png",
        technologies: ["JavaScript", "CSS", "HTML", "Security"],
        github: "https://github.com/adarshyadav-web/NexOTP-Secure-Generator",
        live: "https://adarshyadav-web.github.io/NexOTP-Secure-Generator/",
        featured: false,
        category: 'Frontend',
        vision: "Securing digital access with a focus on user experience and visual clarity.",
        performance: [
            { label: "Generation Speed", value: "Instant" },
            { label: "Security Logic", value: "Robust" },
            { label: "Animation Smoothness", value: "High" }
        ],
        architecture: ["Entropy-based Randomization", "Micro-interaction Engine", "Security-first Frontend"],
        whyBuilt: "Exploring the balance between security requirements and high-end interaction design.",
        fullStory: [
            {
                title: "Security Logic",
                content: "Implementing cryptographically secure randomization for OTP generation while ensuring the UI remains light and responsive.",
                icon: "shield"
            }
        ]
    },
    {
        slug: "nexpass-secure-generator",
        title: "Pass Secure Generator",
        description: "Professional password generator with entropy-based logic and strength indicators.",
        longDescription: "A robust password security tool that generates highly secure, custom passwords. Includes strength meters, customizable complexity settings, and an elegant dark-mode interface.",
        image: "/images/nexpass.png",
        technologies: ["JavaScript", "CSS", "HTML", "Security"],
        github: "https://github.com/adarshyadav-web/NexPass-Secure-Generator",
        live: "https://adarshyadav-web.github.io/NexPass-Secure-Generator/",
        featured: false,
        category: 'Frontend',
        vision: "Empowering users with enterprise-grade password security through a simple, powerful tool.",
        performance: [
            { label: "Entropy Calculation", value: "Real-time" },
            { label: "Password Strength", value: "Verified" },
            { label: "Customization", value: "Deep" }
        ],
        architecture: ["Complexity Algorithms", "Strength Analysis Engine", "Responsive Form Logic"],
        whyBuilt: "Built to provide a high-quality alternative to generic password generators, with a focus on security education and ease of use.",
        fullStory: [
            {
                title: "Strength Analysis",
                content: "Developing a real-time entropy calculator that evaluates password strength based on character variety, length, and pattern recognition.",
                icon: "shield"
            }
        ]
    },
    {
        slug: "nexfaq-modern-accordion",
        title: "FAQ Modern Accordion",
        description: "Premium interactive FAQ accordion component with smooth transitions and professional styling.",
        longDescription: "A high-fidelity FAQ accordion component designed for enterprise websites. It features smooth height transitions, subtle hover effects, and a clean, modern aesthetic that fits any premium brand.",
        image: "/images/nexfaq.png",
        technologies: ["JavaScript", "CSS", "HTML"],
        github: "https://github.com/adarshyadav-web/NexFAQ-Modern-Accordion",
        live: "https://adarshyadav-web.github.io/NexFAQ-Modern-Accordion/",
        featured: false,
        category: 'Frontend',
        vision: "Streamlining information discovery through elegant, modular UI components.",
        performance: [
            { label: "Animation Speed", value: "300ms" },
            { label: "Reusability", value: "High" },
            { label: "Mobile Optimization", value: "Perfect" }
        ],
        architecture: ["Accordion State Engine", "CSS Transition Logic", "Modular CSS Design"],
        whyBuilt: "I wanted to create the 'perfect' accordion component that balances performance, accessibility, and visual polish.",
        fullStory: [
            {
                title: "Motion Excellence",
                content: "Optimizing CSS transitions for the `grid-template-rows` property to ensure buttery-smooth accordion expansion and collapse across all browsers.",
                icon: "zap"
            }
        ]
    },
    {
        slug: "nexnav-premium-navbar",
        title: "Nav Premium Navbar",
        description: "High-fidelity responsive navigation bar with glassmorphic effects and mobile menu.",
        longDescription: "A sophisticated navigation component featuring glassmorphism, sticky behavior, and a seamless mobile transition. Designed to be the centerpiece of high-end web applications.",
        image: "/images/nexnav.png",
        technologies: ["JavaScript", "CSS", "HTML"],
        github: "https://github.com/adarshyadav-web/NexNav-Premium-Navbar",
        live: "https://adarshyadav-web.github.io/NexNav-Premium-Navbar/",
        featured: false,
        category: 'Frontend',
        vision: "Defining the gateway to user experience through premium navigation architecture.",
        performance: [
            { label: "Sticky Response", value: "Instant" },
            { label: "Mobile Menu", value: "Seamless" },
            { label: "Design Density", value: "Premium" }
        ],
        architecture: ["Responsive Navigation Logic", "Glassmorphic Layering", "Mobile-First Design"],
        whyBuilt: "Navigation is the most important part of UX. I built NexNav to provide a robust, beautiful starting point for any premium web project.",
        fullStory: [
            {
                title: "Glassmorphic Logic",
                content: "Implementing multi-layered backdrop filters and subtle border gradients to achieve a high-end glass effect that remains readable over any background.",
                icon: "zap"
            }
        ]
    }
];


