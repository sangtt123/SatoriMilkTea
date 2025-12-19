
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <Header />
      <main>
        <Hero />
        
        {/* Delivery Partners - Premium Redesign */}
        <section className="bg-[#FFFDF5] py-24 border-y border-[#3D2B1F]/5">
          <div className="container mx-auto px-8">
            <div className="flex flex-col items-center">
              {/* Header Label with Lines */}
              <div className="flex items-center gap-8 w-full max-w-4xl mb-16">
                <div className="h-[1px] bg-[#3D2B1F]/10 flex-grow"></div>
                <span className="text-[#3D2B1F] text-[10px] font-bold uppercase tracking-[0.5em] whitespace-nowrap opacity-60">
                  Đặt hàng trực tuyến qua
                </span>
                <div className="h-[1px] bg-[#3D2B1F]/10 flex-grow"></div>
              </div>

              {/* Partner Grid */}
              <div className="flex flex-wrap justify-center gap-12 md:gap-24">
                {/* ShopeeFood */}
                <a href="#" className="group flex flex-col items-center gap-6 transition-all">
                  <div className="w-24 h-24 rounded-full border border-[#3D2B1F]/10 flex items-center justify-center bg-white shadow-sm group-hover:shadow-xl group-hover:border-[#E7B433] group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg" 
                      className="h-8 transition-all duration-500" 
                      alt="ShopeeFood" 
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] group-hover:text-[#E7B433] transition-colors">ShopeeFood</span>
                    <span className="text-[8px] text-stone-400 font-medium uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-all">Giao ngay 15'</span>
                  </div>
                </a>

                {/* GrabFood */}
                <a href="#" className="group flex flex-col items-center gap-6 transition-all">
                  <div className="w-24 h-24 rounded-full border border-[#3D2B1F]/10 flex items-center justify-center bg-white shadow-sm group-hover:shadow-xl group-hover:border-[#E7B433] group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/4/4b/Grab_Logo.svg" 
                      className="h-6 transition-all duration-500" 
                      alt="GrabFood" 
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] group-hover:text-[#E7B433] transition-colors">GrabFood</span>
                    <span className="text-[8px] text-stone-400 font-medium uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-all">Ưu đãi Freeship</span>
                  </div>
                </a>

                {/* Xanh Ngon - Custom Style */}
                <a href="#" className="group flex flex-col items-center gap-6 transition-all">
                  <div className="w-24 h-24 rounded-full border border-[#3D2B1F]/10 flex items-center justify-center bg-white shadow-sm group-hover:shadow-xl group-hover:border-[#E7B433] group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">
                    <div className="w-10 h-10 bg-[#3D2B1F] rounded-full flex items-center justify-center group-hover:bg-[#E7B433] transition-colors duration-500">
                      <span className="text-[14px] text-white group-hover:text-[#3D2B1F] font-bold font-serif">X</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] group-hover:text-[#E7B433] transition-colors">Xanh Ngon</span>
                    <span className="text-[8px] text-stone-400 font-medium uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-all">Thuần Việt</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <Products />

        {/* Brand Focus Section */}
        <section className="py-40 bg-[#E7B433] text-center px-8 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-6xl md:text-9xl font-bold text-[#3D2B1F] italic mb-10 tracking-tighter font-serif">Satori To-Go.</h3>
            <p className="text-[#3D2B1F] text-sm font-bold uppercase tracking-[0.6em] mb-12">Mang hương vị tỉnh thức đi muôn nơi</p>
            <div className="w-24 h-px bg-[#3D2B1F] mx-auto"></div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none italic text-[300px] font-bold flex items-center justify-center text-[#3D2B1F] select-none font-serif">
            SATORI
          </div>
        </section>

        <About />

        {/* Editorial Style Testimonial */}
        <section className="py-40 bg-[#FFF9E6]">
          <div className="container mx-auto px-8 text-center max-w-5xl">
            <div className="mb-20">
               <span className="text-8xl text-[#E7B433] opacity-30 leading-none font-serif">“</span>
               <p className="text-4xl md:text-6xl font-bold text-[#3D2B1F] italic leading-[1.1] mb-16 tracking-tight font-serif">
                Vị trà thanh khiết, không quá ngọt, trân châu mềm dẻo. Satori mang lại cảm giác bình yên ngay từ ngụm đầu tiên giữa lòng Huế mộng mơ.
               </p>
               <div className="h-1 bg-[#E7B433] w-16 mx-auto mb-10"></div>
               <h5 className="text-sm font-bold uppercase tracking-[0.4em] text-[#3D2B1F]">Nguyễn Hoàng Anh</h5>
               <p className="text-stone-400 text-xs mt-3 uppercase tracking-widest">Khách hàng thân thiết</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default App;
