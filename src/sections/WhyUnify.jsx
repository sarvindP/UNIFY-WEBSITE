import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const WhyUnify = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".reveal-text", {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 75%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.2
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-24 bg-secondary/50 border-y border-border/50">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8 reveal-text">
                            Why Unify?
                        </h2>
                    </div>
                    <div>
                        <p className="text-xl text-muted-foreground leading-relaxed mb-6 reveal-text">
                            We don't just build websites; we build ecosystems.
                            Our integrated approach ensures that every pixel, line of code, and piece of content serves a unified purpose: growth.
                        </p>
                        <ul className="space-y-4 reveal-text">
                            {["Data-Driven Strategy", "Premium Aesthetics", "Scalable Technology"].map((item, i) => (
                                <li key={i} className="flex items-center text-foreground font-medium">
                                    <span className="w-2 h-2 bg-primary rounded-full mr-4" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUnify;
