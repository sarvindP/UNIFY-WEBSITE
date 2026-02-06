import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import sarvindImg from '../assets/photos/sarvind.jpg';
import ghanashyamImg from '../assets/photos/genazzam.jpg';

const Founders = () => {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="py-24 container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
                {/* Founder 1 */}
                <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100 border border-border flex flex-col justify-end p-8 shadow-sm hover:shadow-md transition-all">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-80" />
                    <div className="relative z-10">
                        <img src={sarvindImg} alt="" />
                        <h3 className="text-3xl font-bold text-white mb-1">Sarvind Up</h3>
                        <p className="text-white/80 font-medium mb-4">Founder of UNIFY AGENCY</p>
                        <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                            Visionary technologist merging aesthetic purity with code. Leading the digital direction of Unify.
                        </p>
                    </div>
                </div>

                {/* Founder 2 */}
                <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-gray-100 border border-border flex flex-col justify-end p-8 shadow-sm hover:shadow-md transition-all">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-80" />
                    <div className="relative z-10">
                        <img src={ghanashyamImg} alt="" />
                        <h3 className="text-3xl font-bold text-white mb-1">Ghanashyam</h3>
                        <p className="text-white/80 font-medium mb-4">Co-founder of unify agency</p>
                        <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                            Strategist focused on scaling brands and building lasting partnerships. Driving the growth engine of Unify.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Founders;
