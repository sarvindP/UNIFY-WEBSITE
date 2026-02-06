import React, { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
    const containerRef = useRef(null);
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Refresh ScrollTrigger after a short delay to ensure Lenis is ready
        const timer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 800);
        return () => clearTimeout(timer);
    }, [testimonials]);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
                const response = await fetch(`${API_BASE_URL}/api/testimonials`);
                const data = await response.json();
                setTestimonials(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error fetching testimonials:", error);
            }
            setLoading(false);
        };
        fetchTestimonials();
    }, []);

    useGSAP(() => {
        if (testimonials.length === 0) return;

        // Simple entrance for header
        gsap.fromTo(".testimonial-header > *",
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 90%",
                }
            }
        );

        // Explicit fromTo to ensure it reaches opacity 1
        gsap.fromTo(".testimonial-card",
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.15,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".testimonial-grid",
                    start: "top 90%",
                }
            }
        );
    }, { scope: containerRef, dependencies: [testimonials] });

    if (!loading && testimonials.length === 0) return null;

    return (
        <section ref={containerRef} className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
            <div className="container mx-auto">
                {/* Header */}
                <div className="testimonial-header text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 mb-6">
                        <div className="w-3 h-3 border-t-2 border-l-2 border-primary"></div>
                        <span className="text-sm font-bold uppercase tracking-widest text-[#666]">Testimonials</span>
                        <div className="w-3 h-3 border-b-2 border-r-2 border-primary"></div>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-[#111]">
                        Results that <span className="text-primary-stroke font-bold">speaks volume</span>
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-medium text-gray-400 mb-8">Read success stories</h3>
                    <p className="text-lg text-muted-foreground">Find out how our happy clients are raving about us.</p>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="flex justify-center p-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="testimonial-grid relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {testimonials.map((item) => (
                            <div
                                key={item.id}
                                className={`testimonial-card relative p-8 md:p-10 rounded-[3rem] border border-black/[0.03] flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group
                                    ${item.dark ? 'bg-[#121212] text-white shadow-xl' : 'bg-white text-black shadow-lg shadow-black/5'}
                                    ${item.type === 'large' ? 'lg:col-span-1 lg:row-span-2 min-h-[500px]' : ''}
                                    ${item.type === 'wide' ? 'lg:col-span-2' : ''}
                                `}
                            >
                                <div>
                                    {item.metric && (
                                        <div className="mb-8">
                                            <span className="text-6xl md:text-8xl font-bold block leading-none tracking-tighter">{item.metric}</span>
                                            <span className={`font-semibold block mt-3 ${item.dark ? 'text-white/50' : 'text-muted-foreground'}`}>{item.metricGoal}</span>
                                        </div>
                                    )}

                                    <Quote
                                        className={`mb-6 ${item.dark ? 'text-white/10' : 'text-primary/10'}`}
                                        size={40}
                                        fill="currentColor"
                                    />

                                    <p className={`text-xl md:text-2xl leading-relaxed mb-10 font-medium ${item.dark ? 'text-white/90' : 'text-foreground/90'}`}>
                                        "{item.quote}"
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-current/10 pt-8 mt-auto">
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={item.author.avatar}
                                            alt={item.author.name}
                                            className="w-14 h-14 rounded-full object-cover bg-muted border-2 border-current/10"
                                        />
                                        <div>
                                            <h4 className="font-bold text-lg leading-tight">{item.author.name}</h4>
                                            <p className={`text-sm ${item.dark ? 'text-white/40' : 'text-muted-foreground'}`}>{item.author.role}</p>
                                        </div>
                                    </div>
                                    {item.author.logo && (
                                        <img src={item.author.logo} alt="Company Logo" className={`w-8 h-8 opacity-40 group-hover:opacity-100 transition-opacity ${item.dark ? 'invert' : 'grayscale'}`} />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;
