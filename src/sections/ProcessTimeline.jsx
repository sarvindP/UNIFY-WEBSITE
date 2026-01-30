import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const steps = [
    { number: "01", title: "Discovery", desc: "Understanding your vision, market, and goals." },
    { number: "02", title: "Strategy", desc: "Crafting a roadmap for design and technology." },
    { number: "03", title: "Design", desc: "Visualizing the brand with premium aesthetics." },
    { number: "04", title: "Development", desc: "Building scalable, high-performance solutions." },
    { number: "05", title: "Launch", desc: "Deploying to the world with quality assurance." },
];

const ProcessTimeline = () => {
    const containerRef = useRef(null);
    const lineRef = useRef(null);

    useGSAP(() => {
        gsap.to(lineRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top center",
                end: "bottom center",
                scrub: 1
            },
            height: "100%",
            ease: "none"
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-32 container mx-auto px-6 relative bg-background">
            <div className="text-center mb-24">
                <h2 className="text-3xl md:text-5xl font-bold text-foreground">Our Process</h2>
            </div>

            <div className="relative max-w-4xl mx-auto">
                {/* Center Line Background */}
                <div className="absolute left-[20px] md:left-1/2 top-0 w-[2px] h-full bg-border -translate-x-1/2" />

                {/* Animated Fill Line */}
                <div ref={lineRef} className="absolute left-[20px] md:left-1/2 top-0 w-[2px] bg-primary h-0 -translate-x-1/2" />

                <div className="space-y-12">
                    {steps.map((step, index) => (
                        <div key={index} className={`flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>

                            <div className="w-full md:w-1/2 md:px-12 mb-4 md:mb-0 text-left md:text-right">
                                <div className={`${index % 2 !== 0 ? 'md:text-left' : ''}`}>
                                    <h3 className="text-2xl font-bold text-foreground mb-2">{step.title}</h3>
                                    <p className="text-muted-foreground">{step.desc}</p>
                                </div>
                            </div>

                            {/* Dot */}
                            <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 shadow-sm">
                                <span className="text-xs font-bold text-primary">{step.number}</span>
                            </div>

                            <div className="w-1/2 hidden md:block" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
