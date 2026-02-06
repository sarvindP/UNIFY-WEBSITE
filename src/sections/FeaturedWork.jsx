import React, { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeaturedWork = () => {
    const containerRef = useRef(null);
    const [featuredProjects, setFeaturedProjects] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
                const response = await fetch(`${API_BASE_URL}/api/projects`);
                const data = await response.json();

                // Get the first 3 items safely
                const featured = Array.isArray(data) ? data.slice(0, 3) : [];
                setFeaturedProjects(featured);
            } catch (error) {
                console.error("Error fetching featured projects: ", error);
            }
        };

        fetchProjects();
    }, []);

    useGSAP(() => {
        if (featuredProjects.length === 0) return;

        gsap.from(".featured-header", {
            y: 30,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: ".featured-section",
                start: "top 80%",
            }
        });

        gsap.from(".featured-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".featured-grid",
                start: "top 75%",
            }
        });

    }, { scope: containerRef, dependencies: [featuredProjects] });

    if (featuredProjects.length === 0) return null; // Or return a loading state/placeholder

    return (
        <section ref={containerRef} className="featured-section py-32 container mx-auto px-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 featured-header">
                <div>
                    <span className="inline-block py-1 px-3 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
                        Selected Work
                    </span>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
                        Crafting Digital <br /> <span className="text-primary-stroke">Excellence</span>.
                    </h2>
                </div>
                <Link to="/work" className="hidden md:flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors group">
                    View All Projects <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Grid */}
            <div className="featured-grid grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredProjects.map((project) => (
                    <Link to="/work" key={project.id} className="featured-card group block relative">
                        <div className="aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden bg-gray-100 relative mb-6">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                                    <ArrowUpRight size={32} />
                                </div>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-muted-foreground">{project.category}</p>
                    </Link>
                ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-12 md:hidden">
                <Link to="/work" className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors group">
                    View All Projects <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

        </section>
    );
};

export default FeaturedWork;
