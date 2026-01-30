import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BackgroundElements = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Orb 1
            gsap.to(".orb-1", {
                x: "20vw",
                y: "30vh",
                duration: 20,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Animate Orb 2
            gsap.to(".orb-2", {
                x: "-15vw",
                y: "-20vh",
                duration: 25,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Animate Orb 3
            gsap.to(".orb-3", {
                x: "10vw",
                y: "-30vh",
                duration: 22,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
            {/* Top Right - Accent Blue/Purple */}
            <div className="orb-1 absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[120px] mix-blend-multiply opacity-60" />

            {/* Bottom Left - Accent Pink/Red */}
            <div className="orb-2 absolute bottom-[-10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-pink-500/20 blur-[100px] mix-blend-multiply opacity-50" />

            {/* Center-ish - Accent Cyan */}
            <div className="orb-3 absolute top-[40%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-cyan-400/20 blur-[100px] mix-blend-multiply opacity-40" />

            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />
        </div>
    );
};

export default BackgroundElements;
