import React, { useState, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Loader2, Play } from 'lucide-react';
import SEO from '../components/SEO';
import VideoModal from '../components/VideoModal';

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Branding", "Video Production", "Web Development", "UI/UX", "Marketing"];

const Work = () => {
    const containerRef = useRef(null);
    const [filter, setFilter] = useState("All");
    const [projects, setProjects] = useState([]);
    const [videoModal, setVideoModal] = useState({ isOpen: false, url: '' });
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
                const response = await fetch(`${API_BASE_URL}/api/projects`);
                const data = await response.json();
                const projectsData = Array.isArray(data) ? data : [];

                setProjects(projectsData);
                setFilteredProjects(projectsData);
            } catch (error) {
                console.error("Error fetching projects: ", error);
            }
            setLoading(false);
        };

        fetchProjects();
    }, []);

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);

        // Simple filter logic
        if (newFilter === "All") {
            setFilteredProjects(projects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === newFilter));
        }

        // Re-run animation on filter change
        setTimeout(() => {
            gsap.fromTo(".project-card",
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", overwrite: true }
            );
        }, 10);
    };

    useGSAP(() => {
        if (loading) return;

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

    }, { scope: containerRef, dependencies: [loading] });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-transparent">
                <Loader2 className="animate-spin w-10 h-10 text-primary" />
            </div>
        );
    }

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-20">
            <SEO
                title="Our Work"
                description="Browse our portfolio of digital projects including branding, web development, and design solutions for clients in Nadapuram, Kozhikode, and globally."
                keywords="Web Development Portfolio, Branding Projects Kerala, Digital Agency Work, UI/UX Case Studies Nadapuram"
            />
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
                            onClick={() => {
                                if (project.video) {
                                    setVideoModal({ isOpen: true, url: project.video });
                                } else if (project.projectUrl) {
                                    window.open(project.projectUrl, '_blank', 'noopener,noreferrer');
                                }
                            }}
                        >
                            {/* Image Container */}
                            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                                {project.video && (
                                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary shadow-xl scale-90 group-hover:scale-100 transition-transform">
                                            <Play size={32} fill="currentColor" />
                                        </div>
                                    </div>
                                )}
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
                            <div className="flex flex-col gap-1">
                                <h3
                                    className="text-2xl font-bold group-hover:text-primary transition-colors duration-300"
                                    data-cursor-text="View Case"
                                >
                                    {project.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">{project.category}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No projects found in this category.
                    </div>
                )}

                <VideoModal
                    isOpen={videoModal.isOpen}
                    onClose={() => setVideoModal({ ...videoModal, isOpen: false })}
                    videoUrl={videoModal.url}
                />
            </div>
        </div>
    );
}

export default Work;
