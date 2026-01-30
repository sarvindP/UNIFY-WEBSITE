import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
    {
        question: "What services do you offer?",
        answer: "We specialize in end-to-end digital product creation. This includes Brand Strategy, UI/UX Design, Web Development (React, Next.js), and Digital Marketing."
    },
    {
        question: "How long does a typical project take?",
        answer: "Timelines vary by scope. A branding project might take 4-6 weeks, while a full-scale web application could take 3-4 months. We provide detailed timelines during our proposal phase."
    },
    {
        question: "Do you work with startups or enterprises?",
        answer: "Both. We love the energy of startups and the scale of enterprises. Our process adapts to the needs of the partner, whether you're Pre-Seed or Fortune 500."
    },
    {
        question: "What is your pricing model?",
        answer: "We typically work on a project-based fixed fee for defined scopes, or a retainer model for ongoing partnership. We believe in transparency—no hidden fees, ever."
    },
    {
        question: "Will I be able to update the site myself?",
        answer: "Absolutely. We build with CMS integration (Content Management Systems) in mind, empowering your team to make updates without touching a line of code."
    }
];

const FAQ = () => {
    const containerRef = useRef(null);
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useGSAP(() => {
        gsap.from(".faq-item", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 75%",
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-24 container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-16">

                {/* Header */}
                <div className="w-full md:w-1/3">
                    <span className="inline-block py-1 px-3 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
                        FAQ
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                        Common <br /> <span className="text-primary-stroke">Questions</span>.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Everything you need to know about working with us.
                    </p>
                </div>

                {/* Accordion List */}
                <div className="w-full md:w-2/3 space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="faq-item border-b border-border/50 pb-4"
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex justify-between items-center py-4 text-left group"
                            >
                                <span className={`text-xl font-medium transition-colors ${openIndex === index ? 'text-primary' : 'group-hover:text-primary'}`}>
                                    {faq.question}
                                </span>
                                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${openIndex === index ? 'bg-primary text-white border-primary rotate-180' : 'border-border text-muted-foreground'}`}>
                                    {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                                </div>
                            </button>

                            {/* Animated Content */}
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-[200px] opacity-100 mb-4' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="text-muted-foreground leading-relaxed pr-8">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FAQ;
