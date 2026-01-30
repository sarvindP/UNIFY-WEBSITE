import React, { useState, useRef, useLayoutEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "Lumina Financial",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        tags: ["Fintech", "Next.js", "Dashboard"]
    },
    {
        id: 2,
        title: "Aura Botanicals",
        category: "Branding",
        image: "https://images.unsplash.com/photo-1627483252113-f3525ee1f422?q=80&w=2070&auto=format&fit=crop",
        tags: ["Identity", "Packaging", "Eco"]
    },
    {
        id: 3,
        title: "Vortex Gaming",
        category: "UI/UX",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
        tags: ["Esports", "App Design", "Interactive"]
    },
    {
        id: 4,
        title: "Elevate Real Estate",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop",
        tags: ["Property", "React", "Mapbox"]
    },
    {
        id: 5,
        title: "Neon Pulse",
        category: "Marketing",
        image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=2106&auto=format&fit=crop",
        tags: ["Campaign", "Social", "Growth"]
    },
    {
        id: 6,
        title: "Zenith Architecture",
        category: "Branding",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop",
        tags: ["Minimalist", "Print", "Strategy"]
    }
];

const categories = ["All", "Branding", "Web Development", "UI/UX", "Marketing"];

const Work = () => {
    const containerRef = useRef(null);
    const [filter, setFilter] = useState("All");
    const [filteredProjects, setFilteredProjects] = useState(projects);

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);

        // Simple filter logic
        if (newFilter === "All") {
            setFilteredProjects(projects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === newFilter));
        }

        // Re-run animation on filter change
        // We use a small timeout to let React render the new list first
        setTimeout(() => {
            gsap.fromTo(".project-card",
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", overwrite: true }
            );
        }, 10);
    };

    useGSAP(() => {
        gsap.from(".work-hero-text", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Initial load animation for grid
        gsap.fromTo(".project-card",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", delay: 0.5 }
        );

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-20">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="mb-20">
                    <h1 className="work-hero-text text-5xl md:text-8xl font-bold mb-8 tracking-tighter">
                        Selected <span className="text-primary-stroke">Work</span>
                    </h1>

                    {/* Filters */}
                    <div className="work-hero-text flex flex-wrap gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => handleFilterChange(cat)}
                                className={`px-6 py-2 rounded-full border transition-all duration-300 text-sm md:text-base font-medium
                                ${filter === cat
                                        ? 'bg-primary text-white border-primary'
                                        : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="project-card group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Overlay Link Icon */}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                                        <ArrowUpRight size={32} />
                                    </div>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3
                                        className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300"
                                        data-cursor-text="View Case"
                                    >
                                        {project.title}
                                    </h3>
                                    <p className="text-muted-foreground">{project.category}</p>
                                </div>
                                <div className="flex gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs px-3 py-1 rounded-full border border-border/50 text-muted-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No projects found in this category.
                    </div>
                )}

            </div>
        </div>
    );
}

export default Work;
