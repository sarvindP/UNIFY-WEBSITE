import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, TrendingUp, Palette, Layers, Globe, Zap, Shield, Smartphone, BarChart2, MousePointer2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '@/assets/bg/bg.png';

const FloatingElement = ({ children, className, delay = 0, speed = 2 }) => {
    const elRef = useRef(null);

    useGSAP(() => {
        gsap.to(elRef.current, {
            y: 15,
            duration: speed,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: delay
        });
    }, []);

    return (
        <div ref={elRef} className={`absolute hidden lg:flex items-center justify-center p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-white/20 shadow-xl ${className}`}>
            {children}
        </div>
    );
};

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const subRef = useRef(null);
    const btnRef = useRef(null);
    const logoRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Staggered text reveal
        tl.from(".hero-line", {
            y: 150,
            opacity: 0,
            duration: 1.5,
            stagger: 0.15,
            delay: 0.2,
            skewY: 5,
        })
            .from(subRef.current, {
                y: 20,
                opacity: 0,
                duration: 1
            }, "-=0.8")
            .from(btnRef.current, {
                y: 20,
                opacity: 0,
                duration: 1
            }, "-=0.8")
            .from(".floating-el", {
                scale: 0.8,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "back.out(1.7)"
            }, "-=1")
            .from(logoRef.current, {
                opacity: 0,
                y: 20,
                duration: 1
            }, "-=0.5");

        // Floating animation for inline icons
        gsap.to(".hero-icon-float", {
            y: -10,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                each: 0.2,
                from: "random"
            }
        });

    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden bg-cover bg-center bg-no-repeat pt-20"
            style={{ backgroundImage: `url(${heroBg})` }}
        >

            {/* Floating Design Elements */}
            {/* Top Left - Code Snippet */}
            <FloatingElement className="floating-el top-[15%] left-[5%] xl:left-[10%] rotate-[-6deg] w-48 bg-slate-900 border-slate-800" delay={0}>
                <div className="space-y-2 w-full">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    </div>
                    <div className="space-y-1">
                        <div className="h-2 w-3/4 bg-slate-700 rounded-full" />
                        <div className="h-2 w-1/2 bg-slate-700 rounded-full" />
                        <div className="h-2 w-5/6 bg-blue-500/50 rounded-full" />
                    </div>
                    <Code className="absolute bottom-3 right-3 text-slate-600 w-5 h-5" />
                </div>
            </FloatingElement>

            {/* Bottom Left - Analytics */}
            <FloatingElement className="floating-el bottom-[20%] left-[8%] rotate-[12deg] w-40 h-40 bg-white" delay={0.5} speed={2.5}>
                <div className="flex flex-col items-center justify-center p-2">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-3">
                        <TrendingUp className="text-green-600 w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold text-slate-900">+142%</span>
                    <span className="text-xs text-slate-500">Growth</span>
                </div>
            </FloatingElement>

            {/* Top Right - Palette */}
            <FloatingElement className="floating-el top-[18%] right-[8%] xl:right-[12%] rotate-[8deg] w-44 bg-white" delay={1} speed={2.2}>
                <div className="w-full flex flex-col gap-2">
                    <div className="flex items-center gap-3 mb-1">
                        <Palette className="w-5 h-5 text-purple-500" />
                        <span className="text-sm font-semibold text-slate-900">Design</span>
                    </div>
                    <div className="flex gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary" />
                        <div className="h-8 w-8 rounded-full bg-purple-500" />
                        <div className="h-8 w-8 rounded-full bg-pink-500" />
                        <div className="h-8 w-8 rounded-full bg-orange-400" />
                    </div>
                </div>
            </FloatingElement>

            {/* Bottom Right - Layers/UI */}
            <FloatingElement className="floating-el bottom-[25%] right-[5%] rotate-[-10deg] w-52 bg-white" delay={1.5} speed={3}>
                <div className="w-full space-y-3">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                        <Layers className="text-primary w-5 h-5" />
                        <span className="text-xs font-semibold text-slate-700">Components</span>
                    </div>
                    <div className="flex gap-2">
                        <div className="w-1/2 h-16 rounded-lg bg-slate-100 border border-slate-200" />
                        <div className="w-1/2 h-16 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                            <div className="w-6 h-6 rounded bg-primary/20" />
                        </div>
                    </div>
                </div>
            </FloatingElement>


            <div ref={textRef} className="flex flex-col items-center justify-center w-full z-10 ">
                <h1 className="font-bold tracking-tighter leading-[0.9] text-white uppercase">
                    {/* Responsive resizing using clamp/vw */}
                    <div className="overflow-hidden">
                        <span className="hero-line block text-[13vw] md:text-[11vw] lg:text-[9vw]">Build Your</span>
                    </div>
                    <div className="overflow-hidden">
                        <span className="hero-line block text-[13vw] md:text-[11vw] lg:text-[9vw] ">Brand.</span>
                    </div>
                    <div className="overflow-hidden">
                        <span className="hero-line flex items-center justify-center gap-2 md:gap-4 text-[13vw] md:text-[11vw] lg:text-[9vw] leading-none">
                            Grow
                            <span className="flex items-center gap-2 md:gap-4 mx-2">
                                <span className="hero-icon-float bg-yellow-100/10 p-2 md:p-3 rounded-full backdrop-blur-sm border border-yellow-500/20">
                                    <BarChart2 className="w-4 h-4 md:w-8 md:h-8 text-yellow-400" />
                                </span>
                                <span className="hero-icon-float bg-green-100/10 p-2 md:p-3 rounded-full backdrop-blur-sm border border-green-500/20">
                                    <Globe className="w-4 h-4 md:w-8 md:h-8 text-green-400" />
                                </span>
                                <span className="hero-icon-float bg-white p-2 md:p-3 rounded-full backdrop-blur-sm border border-blue-500/20">
                                    <MousePointer2 className="w-4 h-4 md:w-8 md:h-8 text-blue-400 fill-blue-400/20" />
                                </span>
                            </span>
                            It
                        </span>
                    </div>
                    <div className="overflow-hidden">
                        <span className="hero-line block text-[13vw] md:text-[11vw] lg:text-[9vw] ">Digitally.</span>
                    </div>
                </h1>
            </div>


        </section>
    );
};

export default Hero;
