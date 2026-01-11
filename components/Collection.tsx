import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

export const Collection: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 3);
  
  const scrollToFeatured = () => {
     document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="collection" className="bg-[#1A1A1A] text-[#F3F2ED] py-20 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Highlight Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Left: Lifestyle Image */}
          <div className="relative">
            <div className="rounded-[2rem] overflow-hidden h-[600px] w-full relative">
                <img 
                    src="https://images.unsplash.com/photo-1550226891-ef816aed4a98?q=80&w=1000" 
                    alt="Interior Lifestyle" 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                 <div className="absolute top-6 left-6 bg-[#F3F2ED]/10 backdrop-blur-md border border-white/20 p-4 rounded-xl max-w-xs">
                    <h3 className="text-2xl font-bold mb-2">Autumn 24</h3>
                    <p className="text-sm text-stone-300">Natural textures meet industrial precision.</p>
                 </div>
            </div>
          </div>

          {/* Right: Content & Product Grid */}
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl font-medium tracking-tight mb-8">
              collection
            </h2>
            <p className="text-stone-400 text-lg mb-12 leading-relaxed max-w-md">
              At Woodcraft, we are dedicated to crafting bespoke furniture made exclusively from high-quality wood and natural materials. 
              Our designs embrace modern minimalism while incorporating unique creative elements.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-12">
                {featuredProducts.map((product) => (
                    <div key={product.id} className="group cursor-pointer">
                        <div className="bg-[#F3F2ED] rounded-2xl p-4 aspect-square mb-3 relative overflow-hidden">
                            <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <p className="text-xs text-center font-medium opacity-0 group-hover:opacity-100 transition-opacity">{product.name}</p>
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between border-t border-stone-800 pt-8">
                <span className="text-stone-400 text-sm">We embrace quality, minimalism and comfort.</span>
                <button 
                  onClick={scrollToFeatured}
                  className="flex items-center gap-2 bg-[#F3F2ED] text-[#1A1A1A] px-6 py-3 rounded-full text-sm font-bold hover:bg-white transition-colors"
                >
                    view more <ArrowUpRight size={18} />
                </button>
            </div>
          </div>
        </div>

        {/* Separate Furniture Products Listing */}
        <div className="border-t border-stone-800 pt-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                <div>
                    <span className="text-stone-500 uppercase tracking-widest text-xs font-bold block mb-2">Catalogue</span>
                    <h3 className="text-3xl md:text-4xl font-medium">Signature Pieces</h3>
                </div>
                <button 
                  onClick={scrollToFeatured} 
                  className="group flex items-center gap-2 text-sm text-stone-400 hover:text-white transition-colors"
                >
                    View detailed specs <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRODUCTS.map((product) => (
                    <div key={product.id} className="group cursor-pointer bg-[#222] rounded-xl overflow-hidden hover:bg-[#2a2a2a] transition-colors">
                        <div className="aspect-[4/5] overflow-hidden relative">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                {product.category}
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-lg font-bold mb-1">{product.name}</h4>
                                    <p className="text-stone-500 text-xs line-clamp-2">{product.description}</p>
                                </div>
                                <span className="text-sm font-medium">${product.price}</span>
                            </div>
                        </div>
                    </div>
                ))}
                 <div onClick={scrollToFeatured} className="group cursor-pointer bg-transparent border border-stone-800 border-dashed rounded-xl flex flex-col items-center justify-center text-center p-6 hover:border-stone-600 hover:bg-stone-900/50 transition-all min-h-[300px]">
                    <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center mb-4 group-hover:bg-[#F3F2ED] group-hover:text-black transition-colors">
                        <ArrowUpRight size={20} />
                    </div>
                    <h4 className="text-lg font-bold mb-1">Discover More</h4>
                    <p className="text-stone-500 text-xs">Browse the full 2024 catalogue</p>
                 </div>
            </div>
        </div>

      </div>
    </section>
  );
};