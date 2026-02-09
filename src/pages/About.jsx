import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Target, Lightbulb, Users } from 'lucide-react';
import AboutTeam from '../sections/AboutTeam';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        // Hero Animation
        gsap.from(".about-hero-text", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        });

        // Story Section
        gsap.from(".about-story", {
            y: 30,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: ".about-story-section",
                start: "top 80%",
            }
        });

        // Values Grid
        gsap.from(".value-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".values-section",
                start: "top 75%",
            }
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-0">
            <SEO
                title="About Us"
                description="Learn about Unify Agency, a collective of designers and developers in Nadapuram committed to bridging the gap between creative vision and technical reality."
                keywords="About Unify Agency, Digital Agency Kerala, Design Collective Nadapuram, Coding with Soul, Nadapuram Agency Story"
            />

            {/* Hero Section */}
            <div className="container mx-auto px-6 mb-32 text-center">
                <span className="about-hero-text inline-block py-1 px-3 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
                    Who We Are
                </span>
                <h1 className="about-hero-text text-5xl md:text-8xl font-bold mb-8 tracking-tighter">
                    Unifying <span className="text-primary-stroke">Vision</span> <br />
                    & <span className="text-primary-stroke">Reality</span>.
                </h1>
                <p className="about-hero-text text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                    We bridge the gap between creative design and engineering precision to build digital products that stand the test of time.
                </p>
            </div>

            {/* Story Section */}
            <div className="about-story-section container mx-auto px-6 mb-32">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="about-story w-full lg:w-1/2">
                        <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-gray-800 to-black relative">
                            {/* Abstract decorative element */}
                            <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse" />
                            <div className="absolute top-10 left-10 right-10 bottom-10 border border-white/10 rounded-2xl flex items-center justify-center">
                                <span className="text-9xl font-bold text-white/5">UNIFY</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-story w-full lg:w-1/2 space-y-8">
                        <h2 className="text-3xl md:text-5xl font-bold">The Story of Unify</h2>
                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                Unify was born from a simple observation: too often, stunning designs fail in execution, and robust code lacks soul. We set out to change that paradigm.
                            </p>
                            <p>
                                Founded in 2024 by a collective of designers and developers, we believe that true innovation happens at the intersection of disciplines. We don't just hand off files; we collaborate, iterate, and refine until every pixel and every line of code serves a purpose.
                            </p>
                            <p className="font-medium text-foreground">
                                We are not just an agency. We are your digital partners in growth.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values / Mission Section */}
            <div className="values-section container mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    <div className="value-card p-10 rounded-3xl bg-background/50 border border-border/50 backdrop-blur-sm group hover:border-primary/50 transition-colors">
                        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Target size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            To empower forward-thinking brands with digital tools that not only look exceptional but drive real, measurable, and sustainable growth.
                        </p>
                    </div>

                    <div className="value-card p-10 rounded-3xl bg-background/50 border border-border/50 backdrop-blur-sm group hover:border-primary/50 transition-colors">
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Lightbulb size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            A world where technology feels human, intuitive, and limitless. We strive to set new standards for what the mobile web can be.
                        </p>
                    </div>

                    <div className="value-card p-10 rounded-3xl bg-background/50 border border-border/50 backdrop-blur-sm group hover:border-primary/50 transition-colors">
                        <div className="w-14 h-14 rounded-2xl bg-pink-500/10 text-pink-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Users size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">The Culture</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Collaboration is our currency. We foster an environment where crazy ideas are encouraged, and "good enough" is never the goal.
                        </p>
                    </div>

                </div>
            </div>

            {/* Team Section (New Design) */}
            <AboutTeam />

        </div>
    );
}

export default About;
