import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import text from '../assets/bg/text.webp';
const Footer = () => {
    const links = [
        { name: "WORK", path: "/work" },
        { name: "ABOUT", path: "/about" },
        { name: "SERVICES", path: "/services" },
        { name: "CAREERS", path: "/contact" }, // Mapping careers to contact for now
        { name: "CONTACT", path: "/contact" },
    ];

    const socials = [
        { name: "INSTAGRAM", url: "https://instagram.com" },
        { name: "LINKEDIN", url: "https://linkedin.com" },
        { name: "TWITTER", url: "https://twitter.com" },
        { name: "EMAIL", url: "mailto:hello@unify.agency" },
    ];

    return (
        <footer className="bg-primary text-white px-6 pt-24 pb-8 overflow-hidden">
            <div className="container mx-auto max-w-7xl">
                {/* Top Section */}
                <div className="flex flex-col lg:flex-row justify-between mb-32 relative z-10">

                    {/* Left: Headline & CTA */}
                    <div className="max-w-2xl mb-16 lg:mb-0">
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-12 leading-tight">
                            We design brands <br />
                            people remember.
                        </h2>

                        <Link
                            to="/contact"
                            className="bg-white text-black px-10 py-5 rounded-full inline-flex items-center gap-2 font-medium text-lg hover:scale-105 transition-transform duration-300"
                            data-cursor-text="Let's Talk"
                        >
                            Build With Unify <ArrowUpRight size={20} />
                        </Link>

                        <div className="mt-20">
                            <p className="text-white/60 text-sm mb-1">New Business Enquiries:</p>
                            <a href="mailto:hello@unify.agency" className="text-lg hover:text-white/80 transition-colors">
                                hello@unify.agency
                            </a>
                        </div>
                    </div>

                    {/* Right: Links & Socials */}
                    <div className="flex gap-16 md:gap-32">
                        {/* Navigation */}
                        <div className="flex flex-col gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-sm font-medium tracking-wide hover:text-white/70 transition-colors cursor-pointer"
                                    data-cursor-text="?"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* Socials */}
                        <div className="flex flex-col gap-4">
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-medium tracking-wide flex items-center gap-1 hover:text-white/70 transition-colors cursor-pointer"
                                    data-cursor-text="Visit"
                                >
                                    {social.name} <ArrowUpRight size={14} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Giant Typography & Legal */}
                <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8">
                    {/* Legal Mobile */}
                    <div className="flex md:hidden justify-between w-full mb-8 text-xs text-white/50">
                        <p>Bangalore, India</p>
                        <div className="flex gap-4">
                            <Link to="/terms">Terms & Conditions</Link>
                            <Link to="/privacy">Privacy Policy</Link>
                        </div>
                    </div>

                    {/* Massive Logo */}
                    <div className="w-full">
                        <img src={text} alt="Unify" className="w-full h-auto object-cover opacity-90" />
                    </div>

                    {/* Legal Desktop */}
                    <div className="hidden md:flex justify-between w-full absolute bottom-8 left-0 px-6 container mx-auto max-w-7xl pointer-events-none">
                        <div className="flex gap-32 pointer-events-auto">
                            <div className="text-xs text-white/60">
                                <p className="font-semibold text-white mb-1">Bangalore</p>
                                <p>India, Asia</p>
                            </div>
                        </div>

                        <div className="flex gap-12 text-xs text-white/60 pointer-events-auto text-center">
                            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
                            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
