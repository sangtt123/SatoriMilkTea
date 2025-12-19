
import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="home" className="relative min-h-screen bg-[#FFFDF5] overflow-hidden">
            {/* Background Yellow Accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E7B433] transform translate-x-20 -skew-x-12 opacity-10"></div>

            <div className="container mx-auto px-8 min-h-screen flex flex-col md:flex-row items-center justify-between py-32 relative z-10">
                {/* Text Content */}
                <div className="w-full md:w-1/2 mb-20 md:mb-0 animate-in fade-in slide-in-from-left-10 duration-1000">
                    <div className="max-w-xl">
                        <span className="text-[#E7B433] font-bold tracking-[0.3em] uppercase text-[12px] mb-6 block">Huế • 2025</span>
                        <h1 className="text-6xl md:text-[90px] font-bold text-[#3D2B1F] mb-8 leading-[1.1] tracking-tight font-serif italic">
                            Vị Trà <br />
                            <span className="text-[#E7B433] not-italic">Nguyên Bản.</span>
                        </h1>
                        <p className="text-stone-500 text-lg md:text-xl font-normal mb-10 leading-relaxed max-w-md">
                            Khám phá sự giao thoa giữa trà cổ điển Bảo Lộc và phong cách tối giản đương đại. Một trải nghiệm cho tâm trí bình lặng.
                        </p>
                        <div className="flex items-center gap-10">
                            <a href="#menu" className="bg-[#3D2B1F] text-[#E7B433] px-10 py-4 font-semibold text-xs uppercase tracking-[0.2em] hover:shadow-2xl hover:-translate-y-1 transition-all">
                                Thực Đơn
                            </a>
                            <div className="w-12 h-px bg-stone-300"></div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400">Cuộn để khám phá</span>
                        </div>
                    </div>
                </div>

                {/* Visual Composition */}
                <div className="w-full md:w-1/2 relative animate-in fade-in zoom-in duration-1000 delay-300">
                    <div className="relative z-10">
                        {/* Main Image */}
                        <div className="aspect-[4/5] w-full max-w-md mx-auto relative overflow-hidden shadow-2xl rounded-sm">
                            <img
                                src="https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=800&auto=format&fit=crop"
                                className="w-full h-full object-cover transition-all duration-1000"
                                alt="Satori Signature"
                            />
                            <div className="absolute inset-0 bg-[#E7B433]/5 mix-blend-multiply"></div>
                        </div>

                        {/* Overlay Elements */}
                        <div className="absolute -top-12 -right-8 w-40 h-40 border border-[#3D2B1F]/10 hidden lg:block"></div>
                        <div className="absolute -bottom-10 -left-10 bg-[#E7B433] p-10 hidden lg:block shadow-xl">
                            <span className="text-[#3D2B1F] text-5xl font-bold font-serif italic leading-none">01.</span>
                            <p className="text-[#3D2B1F] text-[10px] font-bold uppercase tracking-widest mt-2">The Art of Tea</p>
                        </div>
                    </div>

                    {/* Floating Decorative Text */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-20 rotate-90 hidden xl:block">
                        <span className="text-[#3D2B1F]/5 text-[100px] font-bold uppercase tracking-[0.2em] whitespace-nowrap select-none font-serif">SATORI SPIRIT</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
