
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer id="footer" className="bg-[#3D2B1F] text-[#E7B433] pt-32 pb-16 border-t border-[#E7B433]/10">
            <div className="container mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand Info */}
                    <div className="col-span-1 lg:col-span-1">
                        <h4 className="text-4xl font-bold mb-8 italic tracking-tighter font-serif">Satori.</h4>
                        <p className="text-[#E7B433]/70 mb-8 leading-relaxed italic text-base max-w-xs">
                            "Chân thành trong từng nguyên liệu, tinh tế trong từng giọt trà. Mang hơi thở Bảo Lộc đến Cố đô."
                        </p>
                        <div className="flex flex-col gap-4">
                            <a
                                href="https://www.facebook.com/satorimilktea"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-all"
                            >
                                <span className="w-8 h-8 rounded-full border border-[#E7B433]/30 flex items-center justify-center group-hover:border-white group-hover:bg-[#E7B433] group-hover:text-[#3D2B1F]">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
                                </span>
                                Facebook / Satorimilktea
                            </a>
                            <a href="#" className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:text-white transition-all">
                                <span className="w-8 h-8 rounded-full border border-[#E7B433]/30 flex items-center justify-center group-hover:border-white group-hover:bg-[#E7B433] group-hover:text-[#3D2B1F]">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.584.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                                </span>
                                Instagram / Satori_tea
                            </a>
                        </div>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h5 className="text-[10px] font-bold mb-10 uppercase tracking-[0.4em] text-white/50 border-b border-[#E7B433]/10 pb-4">Liên hệ</h5>
                        <div className="space-y-8">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white mb-2">Cửa hàng tại Huế</p>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=37+Ly+Thuong+Kiet+Hue"
                                    target="_blank"
                                    className="text-[#E7B433]/80 italic text-lg leading-relaxed font-serif hover:text-white transition-colors"
                                >
                                    37 Lý Thường Kiệt,<br />Phú Nhuận, TP. Huế
                                </a>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white mb-2">Đường dây nóng</p>
                                <a href="tel:0855756752" className="text-2xl font-bold font-serif italic hover:text-white transition-colors">0855.756.752</a>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white mb-2">Giờ mở cửa</p>
                                <p className="text-[#E7B433]/80 italic">Thứ Hai - Chủ Nhật / 07:00 - 22:30</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h5 className="text-[10px] font-bold mb-10 uppercase tracking-[0.4em] text-white/50 border-b border-[#E7B433]/10 pb-4">Khám phá</h5>
                        <ul className="space-y-4">
                            {[
                                { name: 'Menu Satori', href: '#menu' },
                                { name: 'Về Chúng Tôi', href: '#about' },
                                { name: 'Chính sách hội viên', href: '#' },
                                { name: 'Tuyển dụng', href: '#' }
                            ].map(item => (
                                <li key={item.name}>
                                    <a href={item.href} className="text-sm italic hover:text-white transition-all inline-block border-b border-transparent hover:border-white pb-1">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h5 className="text-[10px] font-bold mb-10 uppercase tracking-[0.4em] text-white/50 border-b border-[#E7B433]/10 pb-4">Bản tin</h5>
                        <p className="text-[#E7B433]/70 mb-8 italic text-sm">Để lại email để nhận các ưu đãi bí mật và câu chuyện về trà từ Satori.</p>
                        <form className="relative group">
                            <input
                                type="email"
                                placeholder="Địa chỉ email của bạn..."
                                className="w-full bg-transparent border-b border-[#E7B433]/20 py-4 text-[#E7B433] focus:border-white focus:outline-none italic transition-colors"
                            />
                            <button type="submit" className="absolute right-0 top-4 text-[#E7B433] hover:text-white transition-all transform hover:translate-x-1">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-[#E7B433]/10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#E7B433]/40">
                        © 2025 SATORI MILK TEA & COFFEE. ALL RIGHTS RESERVED.
                    </div>
                    <div className="flex gap-10 items-center grayscale opacity-30 hover:opacity-100 transition-all duration-700">
                        <span className="text-[10px] font-bold uppercase tracking-widest">ShopeeFood</span>
                        <div className="w-1 h-1 bg-[#E7B433] rounded-full"></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest">GrabFood</span>
                        <div className="w-1 h-1 bg-[#E7B433] rounded-full"></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Xanh Ngon</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
