import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
    { title: "Transparency", sub: "Clear process. No hidden fees." },
    { title: "Velocity", sub: "Rapid iteration. Fast delivery." },
    { title: "Precision", sub: "Pixel perfect. Clean code." },
    { title: "Impact", sub: "Results driven. Growth focused." }
];

const Values = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".value-row", {
            x: -100,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-24 bg-black text-white relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <span className="inline-block py-1 px-3 rounded-full border border-white/20 bg-white/5 text-white/60 text-sm font-medium mb-12">
                    Our Code
                </span>

                <div className="flex flex-col gap-8">
                    {values.map((item, index) => (
                        <div
                            key={index}
                            className="value-row group flex flex-col md:flex-row md:items-end gap-2 md:gap-8 border-b border-white/10 pb-6 cursor-default transition-all duration-300 hover:pl-8 hover:border-white/40"
                        >
                            <h3 className="text-5xl md:text-8xl font-bold tracking-tighter text-outline-white transition-colors duration-300 group-hover:text-white">
                                {item.title}
                            </h3>
                            <p className="text-white/50 text-lg md:text-xl md:mb-2 opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                                — {item.sub}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Values;
