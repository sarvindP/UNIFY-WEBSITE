import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Cursor = () => {
    const cursorRef = useRef(null);
    const [cursorText, setCursorText] = useState("");
    const [isVisible, setIsVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const isTouchPointer = window.matchMedia("(pointer: coarse)").matches;
            setIsMobile(hasTouch || isTouchPointer);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useGSAP(() => {
        if (isMobile) return;
        const cursor = cursorRef.current;
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });

        const onMouseMove = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        window.addEventListener('mousemove', onMouseMove);

        const onMouseOver = (e) => {
            const target = e.target.closest('a, button, [role="button"], input, textarea, .cursor-trigger');
            if (target) {
                const customText = target.getAttribute('data-cursor-text');
                setCursorText(customText || "Click");
                setIsVisible(true);
            }
        };

        const onMouseOut = (e) => {
            const target = e.target.closest('a, button, [role="button"], input, textarea, .cursor-trigger');
            if (target) {
                setIsVisible(false);
            }
        };

        document.addEventListener('mouseover', onMouseOver);
        document.addEventListener('mouseout', onMouseOut);


        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);
        };
    }, [isMobile]);

    if (isMobile) return null;

    return (
        <div
            ref={cursorRef}
            className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{ transform: 'translate(-50%, -50%)' }}
        >
            <span
                className="text-black text-sm tracking-widest bg-white px-3 py-1 rounded-full whitespace-nowrap"
            >
                {cursorText}
            </span>
        </div>
    );
};

export default Cursor;
