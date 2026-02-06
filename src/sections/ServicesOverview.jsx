import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Palette, Code, Megaphone, Camera, PenTool, Search } from 'lucide-react';
import bgbox from '@/assets/bg/bgbox.png';

const services = [
    { title: "Branding & Design", description: "Identity, Logos, Guidelines", icon: Palette },
    { title: "Web Development", description: "React, Next.js, High Performance", icon: Code },
    { title: "UI/UX Design", description: "User-Centric Interfaces, Prototyping", icon: PenTool },
    { title: "Social Media", description: "Strategy, Management, Growth", icon: Megaphone },
    { title: "Photography & Video", description: "Creative Shoots, Editing, Production", icon: Camera },
    { title: "SEO & Content", description: "Copywriting, Ranking, Strategy", icon: Search },
];

const ServicesOverview = () => {
    const sectionRef = useRef(null);
    const cardRefs = useRef([]);

    useGSAP(() => {
        gsap.from(cardRefs.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        });
    }, { scope: sectionRef });

    const addToRefs = (el) => {
        if (el && !cardRefs.current.includes(el)) {
            cardRefs.current.push(el);
        }
    };

    return (
        <section ref={sectionRef} className="py-24 md:py-32 px-6 container mx-auto bg-background">
            <div className="text-center mb-20">
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Our Services</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                    Comprehensive digital solutions tailored to elevate your brand presence.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div key={index} ref={addToRefs}>
                        <Card className="h-full bg-card border-border hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group cursor-pointer hover:-translate-y-1">
                            <CardHeader>
                                <div className="mb-4 w-12 h-12 rounded-lg flex items-center justify-center group-hover:text-white transition-colors duration-300 relative overflow-hidden">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                                        style={{ backgroundImage: `url(${bgbox})` }}
                                    />
                                    <service.icon className="w-6 h-6 text-white group-hover:text-white transition-colors duration-300 relative z-10" />
                                </div>
                                <CardTitle className="text-card-foreground text-xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-muted-foreground text-base">
                                    {service.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServicesOverview;
