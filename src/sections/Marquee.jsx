import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Marquee = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        // Clone the text content for seamless looping
        const content = textRef.current;
        const width = content.offsetWidth;

        // We create a timeline that moves the content to the left
        gsap.to(content, {
            x: -width / 2, // Move by half the width (since we duplicated the text)
            duration: 20, // Adjust speed here
            ease: "none",
            repeat: -1, // Infinite loop
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="w-full py-12 overflow-hidden bg-background relative z-10 border-y border-border/10">
            <div className="flex whitespace-nowrap" ref={textRef}>
                {/* First Set */}
                <span className="text-7xl md:text-9xl font-bold uppercase tracking-tighter text-outline opacity-20 mr-12 select-none">
                    Strategy • Design • Development • Marketing •
                </span>
                {/* Duplicate Set for Loop */}
                <span className="text-7xl md:text-9xl font-bold uppercase tracking-tighter text-outline opacity-20 mr-12 select-none">
                    Strategy • Design • Development • Marketing •
                </span>
                {/* Triplicate Set for Loop to ensure coverage on large screens */}
                <span className="text-7xl md:text-9xl font-bold uppercase tracking-tighter text-outline opacity-20 mr-12 select-none">
                    Strategy • Design • Development • Marketing •
                </span>
            </div>

            {/* Gradient Fade Masks */}
            <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-background to-transparent z-20" />
            <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-background to-transparent z-20" />
        </div>
    );
};

export default Marquee;
