import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import SEO from '../components/SEO';

import brandingImg from '../assets/services/branding.png';
import webImg from '../assets/services/web_development.png';
import uiuxImg from '../assets/services/ui_ux.png';
import marketingImg from '../assets/services/marketing.png';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: "branding",
        title: "Branding",
        subtitle: "Identity & Strategy",
        description: "We craft visual identities that resonate. From logo conceptualization to comprehensive brand guidelines, we ensure your brand tells a cohesive and compelling story.",
        tags: ["Logo Design", "Brand Strategy", "Visual Identity", "Guidelines"],
        image: brandingImg,
        color: "from-blue-500 to-indigo-600"
    },
    {
        id: "web",
        title: "Web Development",
        subtitle: "Performance & Scale",
        description: "Building robust, high-performance web applications. We utilize modern frameworks like React and Next.js to deliver seamless, fast, and responsive user experiences.",
        tags: ["React / Next.js", "Frontend Architecture", "Performance Optimization", "CMS"],
        image: webImg,
        color: "from-purple-500 to-pink-600"
    },
    {
        id: "uiux",
        title: "UI/UX Design",
        subtitle: "Interaction & Flow",
        description: "User-centric design that delights. We adhere to atomic design principles to create intuitive interfaces that are not only beautiful but also functional and accessible.",
        tags: ["Prototyping", "Wireframing", "User Research", "Interaction Design"],
        image: uiuxImg,
        color: "from-orange-500 to-red-600"
    },
    {
        id: "marketing",
        title: "Digital Marketing",
        subtitle: "Growth & Reach",
        description: "Data-driven strategies to amplify your message. We manage social media, SEO, and content creation to ensure your brand reaches the right audience at the right time.",
        tags: ["Social Media", "SEO", "Content Strategy", "Analytics"],
        image: marketingImg,
        color: "from-green-500 to-teal-600"
    }
];

const Services = () => {
    const wrapperRef = useRef(null);
    const textSectionsRef = useRef(null);
    const imagesContainerRef = useRef(null);
    const [activeService, setActiveService] = useState(0);

    useGSAP(() => {
        // Hero Text Animation
        gsap.from(".service-hero-text", {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out"
        });

        // 1. PINNING
        // Pin the Images Container (left side) while the text sections (right side) scroll.
        // We use the wrapper as the trigger span.

        // This calculates the total distance the right side needs to scroll
        // and keeps the left side pinned for that duration.
        if (window.innerWidth >= 1024) { // Only on Desktop
            ScrollTrigger.create({
                trigger: wrapperRef.current,
                start: "top top",
                end: "bottom bottom",
                pin: imagesContainerRef.current,
                scrub: true,
                // markers: true, // Internal verification
            });
        }

        // 2. IMAGE SWITCHING
        // Trigger image changes when each text section hits the center of the viewport
        services.forEach((service, index) => {
            ScrollTrigger.create({
                trigger: `#service-${index}`,
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveService(index),
                onEnterBack: () => setActiveService(index),
            });
        });

    }, { scope: wrapperRef, dependencies: [window.innerWidth] });

    return (
        <div className="bg-background min-h-screen text-foreground selection:bg-primary/30">
            <SEO
                title="Our Expertise"
                description="Explore our range of digital services including Branding, Web Development, UI/UX Design, and Digital Marketing tailored for businesses in Nadapuram and beyond."
                keywords="Web Development Nadapuram, UI/UX Design Kozhikode, Branding Services Kerala, Digital Strategy Nadapuram"
            />
            {/* Hero Section */}
            <section className="h-[70vh] flex flex-col justify-center items-center px-6 relative">
                <h1 className="service-hero-text text-6xl md:text-9xl font-bold tracking-tighter mb-6 text-center">
                    Our <span className="text-primary-stroke">Expertise</span>
                </h1>
                <p className="service-hero-text text-xl md:text-2xl text-muted-foreground max-w-2xl text-center leading-relaxed">
                    We don't just build websites. We build digital legacies.
                    Explore how we can transform your business.
                </p>

                <div className="absolute bottom-10 animate-bounce">
                    <ArrowDown className="text-muted-foreground" size={32} />
                </div>
            </section>

            {/* Sticky Scroll Wrapper */}
            {/* This wrapper contains both the pinned left side and scrolling right side */}
            <section ref={wrapperRef} className="relative flex flex-col lg:flex-row">

                {/* Left Side (Sticky Image/Visual Container) */}
                {/* Removed CSS 'sticky', relying on GSAP 'pin' */}
                <div
                    ref={imagesContainerRef}
                    className="hidden lg:flex w-1/2 h-screen flex-col justify-center items-center p-12 lg:p-24 border-r border-border/50 overflow-hidden"
                >
                    <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl">
                        {services.map((service, index) => (
                            <div
                                key={service.id}
                                className={`absolute inset-0 w-full h-full bg-background transition-opacity duration-700
                                ${activeService === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                            >
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-[2s]"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20 mix-blend-overlay`} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side (Scrollable Content) */}
                <div ref={textSectionsRef} className="w-full lg:w-1/2">
                    {services.map((service, index) => (
                        <div
                            id={`service-${index}`}
                            key={service.id}
                            className="min-h-screen flex flex-col justify-center p-8 md:p-16 lg:p-24 border-b border-border/50 bg-background"
                        >
                            {/* Mobile Image (Visible only on small screens) */}
                            <div className="lg:hidden mb-8 w-full aspect-video rounded-2xl overflow-hidden shadow-lg relative">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20 mix-blend-overlay`} />
                            </div>

                            <span className="text-primary font-mono mb-4 text-sm tracking-widest uppercase">0{index + 1} / {service.title}</span>
                            <h2
                                className="text-4xl md:text-6xl font-bold mb-8 leading-tight cursor-default"
                                data-cursor-text="Read More"
                            >
                                {service.subtitle}
                            </h2>
                            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                                {service.description}
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {service.tags.map(tag => (
                                    <span key={tag} className="px-5 py-2 rounded-full border border-border/50 text-sm font-medium hover:bg-primary hover:text-white transition-colors cursor-default">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </section>

            {/* Call to Action Footer (Simple) */}
            <section className="py-32 flex justify-center items-center bg-black text-white">
                <h2
                    className="text-6xl md:text-8xl font-bold tracking-tighter hover:text-primary transition-colors cursor-pointer"
                    data-cursor-text="Start Now"
                >
                    Let's Work.
                </h2>
            </section>
        </div>
    );
}

export default Services;
