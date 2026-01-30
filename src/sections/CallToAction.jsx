import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CallToAction = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
        gsap.fromTo(textRef.current,
            { x: '100%' },
            {
                x: '-100%',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                }
            }
        );
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-52 overflow-hidden bg-background relative mt-10">
            <div className="absolute inset-x-0 -translate-y-1/2 top-1/2 pointer-events-none select-none whitespace-nowrap">
                <h2
                    ref={textRef}
                    className="text-[20vw] leading-none font-bold text-black tracking-tighter uppercase"
                >
                    Ready to Unify?
                </h2>
            </div>

        </section>
    );
};

export default CallToAction;
