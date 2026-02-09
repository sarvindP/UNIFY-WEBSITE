import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import gsap from 'gsap';

const VideoModal = ({ isOpen, onClose, videoUrl }) => {
    const modalRef = useRef(null);
    const overlayRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3 });
            gsap.fromTo(contentRef.current,
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' }
            );
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleClose = () => {
        gsap.to(contentRef.current, { scale: 0.8, opacity: 0, duration: 0.3, ease: 'power3.in', onComplete: onClose });
        gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
    };

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-10">
            {/* Overlay */}
            <div
                ref={overlayRef}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm opacity-0"
                onClick={handleClose}
            />

            {/* Content */}
            <div
                ref={contentRef}
                className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl z-10"
            >
                <button
                    onClick={handleClose}
                    className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                    <X size={24} />
                </button>

                <video
                    src={videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                />
            </div>
        </div>
    );
};

export default VideoModal;
