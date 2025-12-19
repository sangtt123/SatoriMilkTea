
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Câu Chuyện', href: '#about' },
    { name: 'Liên Hệ', href: '#footer' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${isScrolled ? 'bg-[#E7B433] py-3 shadow-xl' : 'bg-[#E7B433] py-5'}`}>
        <div className="container mx-auto px-8">
          {/* Mobile Header */}
          <div className="flex justify-between items-center md:hidden">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="text-2xl font-bold italic font-serif text-[#3D2B1F]">Satori</a>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="text-[#3D2B1F] p-2"
              aria-label="Open Menu"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:grid grid-cols-3 items-center">
            <div className="flex gap-10">
              <a href="#menu" onClick={(e) => handleLinkClick(e, '#menu')} className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] hover:text-white transition-all">Menu</a>
              <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] hover:text-white transition-all">Câu Chuyện</a>
            </div>

            <div className="text-center">
              <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="inline-block group">
                <span className="text-4xl font-bold tracking-tighter text-[#3D2B1F] font-serif italic block group-hover:scale-105 transition-transform duration-700">Satori</span>
                <span className="text-[8px] font-bold uppercase tracking-[0.5em] text-white block -mt-1">Tea & Coffee</span>
              </a>
            </div>

            <div className="flex gap-10 justify-end items-center">
              <a href="#footer" onClick={(e) => handleLinkClick(e, '#footer')} className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] hover:text-white transition-all">Liên Hệ</a>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[110] bg-[#3D2B1F] transition-all duration-700 ease-in-out ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col h-full p-12">
          <div className="flex justify-between items-center mb-24">
            <span className="text-3xl font-bold italic font-serif text-[#E7B433]">Satori.</span>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="text-[#E7B433] p-2 hover:rotate-90 transition-transform duration-500"
            >
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex flex-col gap-12">
            {navLinks.map((link, idx) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-5xl font-serif italic text-[#E7B433] hover:text-white transition-all transform ${isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-auto pt-12 border-t border-[#E7B433]/10">
             <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-6">Kết nối với chúng tôi</p>
             <div className="flex gap-8">
               <a href="https://www.facebook.com/satorimilktea" target="_blank" className="text-[#E7B433] text-sm uppercase font-bold tracking-widest">Facebook</a>
               <a href="#" className="text-[#E7B433] text-sm uppercase font-bold tracking-widest">Instagram</a>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
