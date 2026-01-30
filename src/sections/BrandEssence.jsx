import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BrandEssence = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        const words = textRef.current.querySelectorAll('.word');

        gsap.fromTo(words,
            {
                y: 100,
                opacity: 0,
                rotateX: -45
            },
            {
                y: 0,
                opacity: 1,
                rotateX: 0,
                stagger: 0.05,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                    end: "bottom 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        gsap.from(".quote-icon", {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            delay: 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            }
        });

    }, { scope: containerRef });

    // Split text into words for animation
    const quote = "We don't just build websites. We craft digital legacies that stand the test of time.";
    const words = quote.split(" ");

    return (
        <section ref={containerRef} className="py-32 md:py-48 container mx-auto px-6 relative overflow-hidden">
            <div className="max-w-5xl mx-auto text-center relative z-10">
                <Quote className="quote-icon w-12 h-12 md:w-20 md:h-20 text-primary/20 mx-auto mb-12" />

                <h2 ref={textRef} className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tighter">
                    {words.map((word, index) => (
                        <span key={index} className="inline-block overflow-hidden mx-[0.15em] py-2">
                            <span className="word inline-block origin-bottom transform">
                                {word}
                            </span>
                        </span>
                    ))}
                </h2>

                <div className="mt-12 flex justify-center">
                    <div className="h-20 w-[1px] bg-gradient-to-b from-primary to-transparent" />
                </div>
            </div>

            {/* Background enhancement */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-radial-gradient from-primary/5 to-transparent blur-[100px] z-0 pointer-events-none" />
        </section>
    );
};

export default BrandEssence;
