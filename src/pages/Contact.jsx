import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';

const Contact = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".contact-hero", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        });

        gsap.from(".contact-info", {
            x: -50,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: "power3.out"
        });

        gsap.from(".contact-form", {
            x: 50,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: "power3.out"
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-20 relative">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="mb-20 text-center">
                    <h1 className="contact-hero text-5xl md:text-8xl font-bold mb-6 tracking-tighter">
                        Let's Start a <span className="text-primary-stroke">Project</span>
                    </h1>
                    <p className="contact-hero text-xl text-muted-foreground max-w-2xl mx-auto">
                        Have an idea? We'd love to hear about it. Send us a message and let's build something extraordinary together.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">

                    {/* Left Side: Contact Info */}
                    <div className="contact-info w-full lg:w-1/3 space-y-12">

                        {/* Details */}
                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Email</h3>
                                    <p className="text-muted-foreground group-hover:text-primary transition-colors">hello@unify.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Phone</h3>
                                    <p className="text-muted-foreground group-hover:text-primary transition-colors">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Office</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        123 Innovation Dr, Suite 500<br />
                                        San Francisco, CA 94103
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="pt-8 border-t border-border/50">
                            <h3 className="font-bold mb-6 text-lg">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="#" className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">
                                    <Instagram size={20} />
                                </a>
                                <a href="#" className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                                    <Twitter size={20} />
                                </a>
                                <a href="#" className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all">
                                    <Linkedin size={20} />
                                </a>
                            </div>
                        </div>

                    </div>

                    {/* Right Side: Form */}
                    <div className="contact-form w-full lg:w-2/3 bg-background/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-border/50 shadow-lg">
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Your Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-4 text-xl transition-colors placeholder:text-muted-foreground/30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Your Email</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-4 text-xl transition-colors placeholder:text-muted-foreground/30"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Service Interest</label>
                                <div className="flex flex-wrap gap-3 pt-2">
                                    {["Branding", "Web Design", "Development", "Marketing"].map(service => (
                                        <button
                                            key={service}
                                            type="button"
                                            className="px-6 py-3 rounded-full border border-border hover:bg-primary hover:text-white hover:border-primary transition-all text-sm font-medium"
                                        >
                                            {service}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Project Details</label>
                                <textarea
                                    rows="4"
                                    placeholder="Tell us about your project goals and timeline..."
                                    className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-4 text-xl transition-colors placeholder:text-muted-foreground/30 resize-none"
                                />
                            </div>

                            <div className="pt-8 flex justify-end">
                                <button className="group relative px-8 py-4 bg-foreground text-background rounded-full font-bold text-lg overflow-hidden flex items-center gap-4 hover:pr-6 transition-all">
                                    <span>Send Message</span>
                                    <div className="w-8 h-8 rounded-full bg-background/20 flex items-center justify-center group-hover:bg-background group-hover:text-foreground transition-all">
                                        <ArrowRight size={16} />
                                    </div>
                                </button>
                            </div>
                        </form>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Contact;
