import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';

const Contact = () => {
    const containerRef = useRef(null);
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        interest: 'Branding',
        message: ''
    });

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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleInterestChange = (interest) => {
        setFormData({ ...formData, interest });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

            if (!accessKey || accessKey === '6fce00a6-4ee7-4bc1-930d-816176cee69b') {
                throw new Error('Web3Forms Access Key is missing. Please add it to your .env file.');
            }

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: formData.name,
                    email: formData.email,
                    interest: formData.interest,
                    message: formData.message,
                    subject: `New Project Inquiry: ${formData.interest} from ${formData.name}`,
                    from_name: 'UNIFY Agency Website'
                })
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', interest: 'Branding', message: '' });
                // Reset success message after 5 seconds
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                throw new Error(result.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setErrorMessage(error.message || 'Something went wrong. Please check your network or try again later.');
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <div ref={containerRef} className="min-h-screen bg-transparent pt-32 pb-20 relative text-foreground">
            <SEO
                title="Contact Us"
                description="Get in touch with Unify Agency in Nadapuram, Kozhikode. Let's start a project together and build something extraordinary."
                keywords="Contact Digital Agency Nadapuram, Hire Web Designers Kerala, Branding Inquiry, Business Enquiries Nadapuram"
            />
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
                                    <h3 className="text-xl font-bold mb-1 font-heading">Email</h3>
                                    <p className="text-muted-foreground group-hover:text-primary transition-colors">hello@unifyagency.in</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1 font-heading">Phone</h3>
                                    <p className="text-muted-foreground group-hover:text-primary transition-colors">+91 9746016884</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group cursor-pointer">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1 font-heading">Office</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Nadapuram, Kozhikode<br />
                                        Kerala, India - 673504
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="pt-8 border-t border-border/50">
                            <h3 className="font-bold mb-6 text-lg font-heading">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="https://www.instagram.com/unify.agency/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">
                                    <Instagram size={20} />
                                </a>
                            </div>
                        </div>

                    </div>

                    {/* Right Side: Form */}
                    <div className="contact-form w-full lg:w-2/3 bg-background/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-border/50 shadow-lg">

                        {status === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
                                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                    <CheckCircle2 size={48} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-3xl font-bold font-heading">Message Sent!</h3>
                                    <p className="text-muted-foreground text-lg">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                </div>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-primary font-bold hover:underline"
                                >
                                    Send another one
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground font-heading">Your Name</label>
                                        <input
                                            required
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-4 text-xl transition-colors placeholder:text-muted-foreground/30"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground font-heading">Your Email</label>
                                        <input
                                            required
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-4 text-xl transition-colors placeholder:text-muted-foreground/30"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground font-heading">Service Interest</label>
                                    <div className="flex flex-wrap gap-3 pt-2">
                                        {["Branding", "Web Design", "Development", "Marketing", "Other"].map(service => (
                                            <button
                                                key={service}
                                                type="button"
                                                onClick={() => handleInterestChange(service)}
                                                className={`px-6 py-3 rounded-full border transition-all text-sm font-medium ${formData.interest === service
                                                    ? 'bg-primary text-white border-primary'
                                                    : 'border-border hover:bg-primary/5'}`}
                                            >
                                                {service}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground font-heading">Project Details</label>
                                    <textarea
                                        required
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Tell us about your project goals and timeline..."
                                        className="w-full bg-transparent border-b border-border focus:border-primary outline-none py-4 text-xl transition-colors placeholder:text-muted-foreground/30 resize-none"
                                    />
                                </div>

                                {status === 'error' && (
                                    <div className="flex items-center gap-2 text-red-500 bg-red-500/5 p-4 rounded-lg border border-red-500/20 animate-in fade-in slide-in-from-top-2">
                                        <AlertCircle size={20} />
                                        <p className="text-sm font-medium">{errorMessage}</p>
                                    </div>
                                )}

                                <div className="pt-8 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className={`group relative px-8 py-4 bg-foreground text-background rounded-full font-bold text-lg overflow-hidden flex items-center gap-4 transition-all ${status === 'loading' ? 'pl-6 cursor-not-allowed opacity-80' : 'hover:pr-6'}`}
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 size={24} className="animate-spin" />
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Message</span>
                                                <div className="w-8 h-8 rounded-full bg-background/20 flex items-center justify-center group-hover:bg-background group-hover:text-foreground transition-all">
                                                    <ArrowRight size={16} />
                                                </div>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Contact;

