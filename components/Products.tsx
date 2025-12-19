
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  const [filter, setFilter] = useState('Tất cả');
  const categories = ['Tất cả', 'Trà Sữa', 'Trà Trái Cây', 'Cafe', 'Đá Tuyết'];
  const filtered = filter === 'Tất cả' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  return (
    <section id="menu" className="py-32 bg-[#FFFDF5]">
      <div className="container mx-auto px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#E7B433] font-bold uppercase tracking-[0.3em] text-[11px] mb-4 block">Thưởng trà</span>
          <h2 className="text-5xl md:text-6xl font-bold text-[#3D2B1F] mb-8 font-serif italic">Thực Đơn Satori</h2>
          <div className="h-0.5 w-16 bg-[#E7B433] mx-auto mb-10"></div>
          <div className="flex flex-wrap justify-center gap-8">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`text-[11px] font-bold uppercase tracking-widest transition-all pb-2 border-b-2 ${filter === cat ? 'text-[#3D2B1F] border-[#E7B433]' : 'text-stone-300 border-transparent hover:text-[#E7B433]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {filtered.map(product => (
            <div key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-white shadow-sm hover:shadow-xl transition-all duration-500">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500"></div>
                
                {/* Product Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="absolute top-4 left-4 flex gap-2">
                    {product.tags.map(tag => (
                      <span key={tag} className="bg-[#E7B433] text-[#3D2B1F] text-[8px] font-bold uppercase tracking-widest px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-center px-4">
                <h4 className="text-2xl font-bold text-[#3D2B1F] mb-2 font-serif">{product.name}</h4>
                <p className="text-stone-400 text-sm font-normal mb-4 leading-relaxed line-clamp-2">{product.description}</p>
                <div className="flex flex-col items-center">
                  <span className="text-xl font-bold text-[#3D2B1F] border-t border-[#E7B433]/20 pt-4 px-4 inline-block font-serif italic">
                    {product.price.toLocaleString()} VNĐ
                  </span>
                  <p className="text-[9px] text-stone-300 uppercase tracking-[0.2em] mt-2">Đặt hàng qua ShopeeFood / GrabFood</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
