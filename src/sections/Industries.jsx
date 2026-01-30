import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const industries = [
    "Fintech", "Health", "E-Commerce", "SaaS", "Real Estate", "Fashion", "EdTech", "Entertainment"
];

const Industries = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        gsap.to(textRef.current, {
            x: -200, // Move slightly to suggest continuity
            duration: 20,
            ease: "none",
            repeat: -1,
            yoyo: true // Back and forth movement for calmer feel
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-20 border-y border-border/10 overflow-hidden">
            <div className="container mx-auto px-6 mb-8 text-center md:text-left">
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Industries We Serve</p>
            </div>

            <div className="flex whitespace-nowrap" ref={textRef}>
                {[...industries, ...industries, ...industries].map((item, index) => ( // Repeat for length
                    <div key={index} className="inline-block px-8 md:px-16">
                        <span className="text-4xl md:text-6xl font-serif italic text-muted-foreground/40 hover:text-primary hover:font-sans hover:not-italic transition-all duration-500 cursor-default">
                            {item}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Industries;
