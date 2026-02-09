import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import SEO from '../components/SEO';

const Terms = () => {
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
                title="Terms & Conditions"
                description="Read the terms and conditions for using Unify Agency's digital services and website."
            />
            <div className="container mx-auto px-6 max-w-4xl">
                <header className="legal-content mb-16 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
                        Terms & <span className="text-primary-stroke">Conditions</span>
                    </h1>
                    <p className="text-muted-foreground text-lg">Last Updated: February 6, 2024</p>
                </header>

                <div className="legal-content space-y-12 text-lg leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">1. Introduction</h2>
                        <p className="text-muted-foreground">
                            Welcome to UNIFY Agency. By accessing or using our services, you agree to be bound by these terms. Our services include digital design, web development, branding, and marketing strategy.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">2. Services & Project Scope</h2>
                        <p className="text-muted-foreground">
                            Each project is defined by a specific scope of work agreed upon in writing. Any changes to the scope after the project commencement may result in additional charges and timeline adjustments.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">3. Payment Terms</h2>
                        <p className="text-muted-foreground">
                            Unless otherwise specified, projects require a 50% upfront deposit to commence work. Final payment is due upon project completion and prior to delivery of final assets or site launch.
                        </p>
                    </section>


                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">4. Intellectual Property</h2>
                        <p className="text-muted-foreground">
                            Upon final payment, ownership of the final design and code will be transferred to the client. UNIFY Agency retains the right to display the work in our portfolio and marketing materials unless a non-disclosure agreement is in place.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">5. Termination</h2>
                        <p className="text-muted-foreground">
                            Either party may terminate a project with written notice. In the event of termination, the client will be billed for all work completed up to the termination date.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-foreground">6. Limitation of Liability</h2>
                        <p className="text-muted-foreground">
                            UNIFY Agency is not liable for any indirect, incidental, or consequential damages arising from the use of our services or the performance of digital products once delivered.
                        </p>
                    </section>

                    <section className="pt-8 border-t border-border/50">
                        <p className="text-sm text-muted-foreground">
                            If you have any questions regarding these terms, please contact us at <a href="mailto:hello@unifyagency.in" className="text-primary hover:underline">hello@unifyagency.in</a>
                        </p>
                    </section>
                </div>
            </div>
        </div>

    );
};

export default Terms;
