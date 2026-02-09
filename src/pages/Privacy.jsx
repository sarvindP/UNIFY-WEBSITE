import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import SEO from '../components/SEO';

const Privacy = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".legal-content", {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-20">
            <SEO
                title="Privacy Policy"
                description="Learn how Unify Agency handles your personal data and protects your privacy."
            />
            <div className="container mx-auto px-6 max-w-4xl">
                <header className="legal-content mb-16 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
                        Privacy <span className="text-primary-stroke">Policy</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">Last Updated: February 6, 2024</p>
                </header>

                <div className="legal-content space-y-12 text-lg leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">1. Data Collection</h2>
                        <p className="text-muted-foreground">
                            We collect information that you provide directly to us when you fill out a contact form, including your name, email address, and project details. We also collect basic analytics data to improve our website experience.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">2. How We Use Data</h2>
                        <p className="text-muted-foreground">
                            Your information is strictly used to communicate with you about your project inquiries and to provide our services. We do not sell or share your personal data with third parties for marketing purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">3. Security</h2>
                        <p className="text-muted-foreground">
                            We implement industry-standard security measures to protect your information both online and offline. However, no method of transmission over the internet is 100% secure.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">4. Your Rights</h2>
                        <p className="text-muted-foreground">
                            You have the right to access, update, or delete your personal information at any time. To exercise these rights, please contact us at <a href="mailto:hello@unifyagency.in" className="text-primary hover:underline">hello@unifyagency.in</a>.
                        </p>
                    </section>

                    <section className="pt-8 border-t border-border/50">
                        <p className="text-sm text-muted-foreground">
                            We reserve the right to update this policy at any time. Changes will be posted on this page with an updated last modified date.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
