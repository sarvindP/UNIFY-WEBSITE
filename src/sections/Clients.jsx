import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const clients = [
    { name: "FUJAIRAH FOOD COURT", id: 1 },
    { name: "TEA POT", id: 2 },
    { name: "WAFFLE LAB", id: 3 },
    { name: "KRISPI FRIED CHICKEN", id: 4 },
];

const Clients = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".client-logo", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-20 bg-background w-full">
            <div className="container mx-auto px-4">
                <h3 className="text-center text-xl md:text-2xl font-medium text-foreground mb-12">
                    Trusted by 2+ Businesses
                </h3>

                <div className="flex flex-wrap gap-8 md:gap-16 justify-center items-center opacity-80 mix-blend-multiply dark:mix-blend-normal text-center">
                    {clients.map((client) => (
                        <div
                            key={client.id}
                            className="client-logo text-xl md:text-2xl font-bold text-muted-foreground hover:text-foreground transition-colors cursor-default grayscale hover:grayscale-0"
                        >
                            {client.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Clients;
