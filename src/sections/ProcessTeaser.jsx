import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Lightbulb, Wrench, ArrowRight, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ProcessTeaser = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".teaser-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 75%",
            }
        });
    }, { scope: containerRef });

    const steps = [
        { title: "Think", desc: "Strategy & Discovery", icon: Lightbulb },
        { title: "Create", desc: "Design & Development", icon: Wrench },
        { title: "Scale", desc: "Growth & Optimization", icon: Rocket }
    ];

    return (
        <section ref={containerRef} className="py-24 container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <div>
                    <span className="inline-block py-1 px-3 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
                        How We Work
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
                        Simplicity in <br /> <span className="text-primary-stroke">Motion</span>.
                    </h2>
                </div>
                <Link to="/process" className="hidden md:flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors group">
                    View Full Process <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <div key={index} className="teaser-card p-8 rounded-3xl bg-background border border-border/50 hover:border-primary/50 transition-colors group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <step.icon size={120} className="text-primary" />
                        </div>

                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform relative z-10">
                            <span className="font-bold">{index + 1}</span>
                        </div>

                        <h3 className="text-3xl font-bold mb-2 relative z-10">{step.title}</h3>
                        <p className="text-muted-foreground relative z-10">{step.desc}</p>
                    </div>
                ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-12 md:hidden">
                <Link to="/process" className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors group">
                    View Full Process <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </section>
    );
};

export default ProcessTeaser;
