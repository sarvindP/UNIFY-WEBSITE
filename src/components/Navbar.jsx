import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import logo from '../assets/logos/variation4c.png';

const Navbar = () => {
    const location = useLocation();
    const navRef = useRef(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 180) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);



    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Process', path: '/process' },
        { name: 'Work', path: '/work' },
        { name: 'About', path: '/about' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <header
            ref={navRef}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out bg-white ${isScrolled ? ' backdrop-blur-md shadow-sm border-b border-gray-100 py-0' : 'bg-transparent py-2'}`}
        >
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                {/* Logo */}
                <Link to="/" className="flex items-center">
                    <img src={logo} alt="UNIFY" className={`h-10 md:h-12 w-auto object-contain transition-all duration-300 ${isScrolled ? '' : ''}`} />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-medium transition-colors hover:text-primary ${isActive(link.path) ? 'text-primary' : (isScrolled ? 'text-muted-foreground' : 'text-black/90')}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/contact">
                        <Button variant="default" className="ml-4 bg-foreground rounded-full text-background hover:bg-foreground/90 transition-all duration-300">
                            Get in touch
                        </Button>
                    </Link>
                </nav>

                {/* Mobile Nav */}
                <div className="md:hidden">
                    <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-black hover:text-black/80">
                                <Menu className="h-6 w-6 text-black" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="bg-background border-l border-border w-[300px] flex flex-col justify-center">
                            <VisuallyHidden.Root>
                                <SheetTitle>Menu</SheetTitle>
                                <SheetDescription>Navigation Menu</SheetDescription>
                            </VisuallyHidden.Root>
                            <nav className="flex flex-col gap-6 items-center">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="text-2xl font-medium text-foreground hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <Link to="/contact" onClick={() => setIsMobileOpen(false)} className="w-full">
                                    <Button className="mt-4 w-full">
                                        Start Project
                                    </Button>
                                </Link>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
