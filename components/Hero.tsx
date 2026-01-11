import React from 'react';
import { ArrowUpRight, Armchair } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToCollection = () => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen pt-20 pb-12 px-4 md:px-8 flex flex-col justify-between overflow-hidden">
      
      {/* Top Content Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full z-10 mt-8 md:mt-0">
        <div className="max-w-xs mb-8 md:mb-0">
          <p className="text-xs md:text-sm leading-relaxed text-gray-600">
            Our mission is to deliver bespoke furniture that is purely made from wood and natural supplies.
            Our products reflect modern minimalism with a touch of creativity.
          </p>
          <button 
            onClick={scrollToCollection}
            className="mt-6 flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-full text-sm font-medium hover:scale-105 transition-transform"
          >
            explore <ArrowUpRight size={18} />
          </button>
        </div>
      </div>

      {/* Giant Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none select-none">
        <h1 className="text-[18vw] md:text-[16vw] font-black leading-none tracking-tighter text-[#1A1A1A]">
          woodcraft
        </h1>
      </div>

      {/* Central Image (Overlapping Text) */}
      <div className="relative z-10 w-full flex justify-center mt-[-10vw] md:mt-[-12vw] mb-12 pointer-events-none">
        <div className="w-[70vw] md:w-[35vw] aspect-[4/5] rounded-t-full relative">
           {/* We use a specific image that looks good as a cutout or central piece */}
           <img 
            src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1000&auto=format&fit=crop" 
            alt="Signature Chair" 
            className="w-full h-full object-cover rounded-[3rem] shadow-2xl"
           />
        </div>
      </div>

      {/* Bottom Floating Card */}
      <div className="absolute bottom-8 right-4 md:right-12 z-20">
         <div 
          onClick={scrollToCollection}
          className="bg-[#E5E3DC] p-4 rounded-2xl border border-stone-300 w-40 md:w-48 shadow-lg hover:-translate-y-2 transition-transform cursor-pointer"
         >
            <div className="bg-white rounded-xl overflow-hidden aspect-square mb-3 relative group">
                <img src="https://picsum.photos/id/1078/200/200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="Collection Preview" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10">
                    <ArrowUpRight className="text-white drop-shadow-md" />
                </div>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wide">full collection</span>
            </div>
         </div>
      </div>
    </section>
  );
};