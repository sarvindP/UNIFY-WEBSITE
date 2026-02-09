import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Compass, PenTool, Code, Rocket, ArrowDown } from 'lucide-react';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        id: "01",
        title: "Discovery",
        description: "We start by listening. We dive deep into your brand, your goals, and your audience to uncover the insights that will drive our strategy.",
        icon: Search,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    {
        id: "02",
        title: "Strategy",
        description: "We map out the path to success. From information architecture to user journeys, we blueprint every interaction to ensure alignment with your objectives.",
        icon: Compass,
        color: "text-purple-500",
        bg: "bg-purple-500/10"
    },
    {
        id: "03",
        title: "Design",
        description: "Where vision takes shape. We craft stunning, intuitive interfaces that captivate users and embody your brand's unique personality.",
        icon: PenTool,
        color: "text-pink-500",
        bg: "bg-pink-500/10"
    },
    {
        id: "04",
        title: "Development",
        description: "We build with precision. Using cutting-edge technologies like React and Next.js, we transform designs into robust, high-performance digital experiences.",
        icon: Code,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
    },
    {
        id: "05",
        title: "Launch",
        description: "Liftoff. We rigorously test, optimize, and deploy your site, ensuring a flawless entry into the market. We don't just launch; we propel.",
        icon: Rocket,
        color: "text-green-500",
        bg: "bg-green-500/10"
    }
];

const Process = () => {
    const containerRef = useRef(null);
    const lineRef = useRef(null);

    useGSAP(() => {
        // Hero Animations
        gsap.from(".process-hero-text", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Timeline Line Animation
        // The line grows as you scroll down the container
        gsap.fromTo(lineRef.current,
            { height: "0%" },
            {
                height: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: ".steps-container",
                    start: "top center",
                    end: "bottom center",
                    scrub: 1,
                }
            }
        );

        // Step Cards Animation
        steps.forEach((step, index) => {
            gsap.from(`#step-${index}`, {
                opacity: 0,
                x: index % 2 === 0 ? -50 : 50, // Alternate entry sides
                duration: 0.8,
                scrollTrigger: {
                    trigger: `#step-container-${index}`,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });

            // Light up the dot
            gsap.to(`#dot-${index}`, {
                backgroundColor: "#2563eb", // Primary blue
                boxShadow: "0 0 20px #2563eb",
                duration: 0.3,
                scrollTrigger: {
                    trigger: `#step-container-${index}`,
                    start: "top center",
                    toggleActions: "play reverse play reverse"
                }
            });
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-20 relative">
            <SEO
                title="Our Process"
                description="Discover how we transform ideas into digital reality through our systematic approach: Discovery, Strategy, Design, Development, and Launch."
                keywords="Web Development Process, Digital Agency Workflow, Design Strategy Nadapuram, Product Development Kerala"
            />

            {/* Header */}
            <div className="container mx-auto px-6 text-center mb-24">
                <h1 className="process-hero-text text-5xl md:text-8xl font-bold mb-6 tracking-tighter">
                    Our <span className="text-primary-stroke">Process</span>
                </h1>
                <p className="process-hero-text text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                    From concept to code, we follow a path of precision and creativity.
                </p>
            </div>

            {/* Timeline Section */}
            <div className="steps-container container mx-auto px-6 relative max-w-5xl">

                {/* Central Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 md:translate-x-0">
                    <div ref={lineRef} className="w-full bg-gradient-to-b from-primary to-purple-500" />
                </div>

                {/* Steps */}
                <div className="flex flex-col gap-12 md:gap-32 pb-32">
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            id={`step-container-${index}`}
                            className={`flex flex-col md:flex-row items-center relative ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Connector Dot */}
                            <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 -translate-x-[5px] md:-translate-x-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 transition-colors duration-500" id={`dot-${index}`} />

                            {/* Spacer */}
                            <div className="w-full md:w-1/2" />

                            {/* Content Card */}
                            <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 pt-2 md:pt-0">
                                <div
                                    id={`step-${index}`}
                                    className="p-8 rounded-3xl bg-background/50 border border-border/50 backdrop-blur-sm hover:border-primary/50 transition-colors group cursor-default"
                                >
                                    <div className={`w-12 h-12 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                        <step.icon size={24} />
                                    </div>
                                    <span className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-muted-foreground/20 to-transparent absolute right-8 top-8 opacity-50 select-none">
                                        {step.id}
                                    </span>
                                    <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="flex justify-center pt-10">
                    <div className="text-center">
                        <ArrowDown className="mx-auto mb-4 animate-bounce text-primary" />
                        <h3 className="text-2xl font-bold">Ready to start?</h3>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Process;
