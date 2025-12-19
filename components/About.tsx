
import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-8">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=800&h=1000&auto=format&fit=crop"
                            alt="Bao Loc Tea"
                            className="w-full aspect-[4/5] object-cover shadow-2xl rounded-sm"
                        />
                        <div className="absolute -bottom-10 -right-10 bg-[#E7B433] p-12 hidden lg:block shadow-2xl">
                            <p className="text-[#3D2B1F] text-[10px] font-bold uppercase tracking-[0.4em] mb-3">Thành lập</p>
                            <span className="text-[#3D2B1F] text-6xl font-bold font-serif italic">2025</span>
                        </div>
                    </div>

                    <div className="md:pl-10">
                        <span className="text-[#E7B433] font-bold uppercase tracking-[0.3em] text-[11px] mb-8 block">Triết lý Satori</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-[#3D2B1F] mb-10 leading-[1.1] font-serif italic">Tâm Huyết Trong <br /> Từng Lá Trà.</h2>
                        <p className="text-stone-500 font-normal text-lg leading-relaxed mb-10">
                            Tại Satori, chúng tôi tin rằng sự tối giản chính là đỉnh cao của sự tinh tế. Mỗi ly trà sữa được phục vụ không chỉ là một thức uống, mà là thành quả của quá trình chắt lọc những lá trà sạch nhất từ vùng cao nguyên Bảo Lộc hùng vĩ.
                        </p>
                        <div className="space-y-10">
                            <div className="flex items-start gap-6">
                                <span className="text-3xl font-bold text-[#E7B433] font-serif italic">01.</span>
                                <div>
                                    <h4 className="text-sm font-bold text-[#3D2B1F] uppercase tracking-widest mb-2">Nguyên liệu bản địa</h4>
                                    <p className="text-stone-400 text-sm">Tuyển chọn từ những nông trường trà hữu cơ lâu đời nhất.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <span className="text-3xl font-bold text-[#E7B433] font-serif italic">02.</span>
                                <div>
                                    <h4 className="text-sm font-bold text-[#3D2B1F] uppercase tracking-widest mb-2">Pha chế thủ công</h4>
                                    <p className="text-stone-400 text-sm">Mỗi công thức đều được cân chỉnh tỉ mỉ để đạt độ hài hòa tuyệt đối.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
