import React from 'react';
import { Leaf, Hammer, Timer, ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-24 px-4 md:px-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Manifesto */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24 items-center">
          <div className="w-full lg:w-1/2">
            <span className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-4 block">Our Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] mb-8 leading-tight">
              Honoring the <br/>
              <span className="text-stone-400 italic">soul</span> of the tree.
            </h2>
            <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
              <p>
                At Woodcraft, we don't just manufacture furniture; we curate relationships between nature and your home. 
                Every knot, grain, and imperfection tells a story that we preserve through meticulous hand-craftsmanship.
              </p>
              <p>
                Born in a small workshop in 1985, our mission remains unchanged: to slow down the pace of consumption by creating 
                timeless pieces that last for generations, not seasons.
              </p>
            </div>
            
            <div className="mt-10 flex gap-4">
               <div className="flex -space-x-4">
                  <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Artisan" />
                  <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" alt="Artisan" />
                  <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100" alt="Artisan" />
               </div>
               <div className="flex flex-col justify-center">
                  <span className="text-xs font-bold text-[#1A1A1A]">Meet the Artisans</span>
                  <span className="text-xs text-stone-500">Master Crafters</span>
               </div>
            </div>

            {/* Added Image */}
            <div className="mt-10 rounded-3xl overflow-hidden h-64 w-full relative shadow-lg">
                <img 
                    src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop" 
                    alt="Furniture Detail" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
             </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
             <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden relative shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern Interior" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                {/* Floating badge */}
                <div className="absolute bottom-8 left-8 bg-[#F3F2ED]/90 backdrop-blur-md p-6 rounded-2xl max-w-[200px] border border-white/50">
                   <img src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=200" alt="Detail" className="w-12 h-12 object-cover rounded-lg mb-4 shadow-sm" />
                   <p className="font-serif italic text-xl text-[#1A1A1A] mb-2">"Quality is never an accident."</p>
                   <span className="text-xs font-bold uppercase tracking-wider text-stone-500">- John Doe, Founder</span>
                </div>
             </div>
             
             {/* Decorative element */}
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#E5E3DC] rounded-full mix-blend-multiply opacity-50 blur-xl animate-pulse"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F3F2ED] p-8 rounded-[2rem] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 group cursor-default">
                <div className="w-12 h-12 bg-white text-[#1A1A1A] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                   <Leaf size={20} />
                </div>
                <h3 className="text-xl font-bold mb-3">Sustainably Sourced</h3>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-300">
                   We plant two trees for every one harvested. Our wood comes exclusively from certified regenerative forests.
                </p>
            </div>

            <div className="bg-[#F3F2ED] p-8 rounded-[2rem] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 group cursor-default">
                <div className="w-12 h-12 bg-white text-[#1A1A1A] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                   <Hammer size={20} />
                </div>
                <h3 className="text-xl font-bold mb-3">Handcrafted Detail</h3>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-300">
                   No assembly lines. Just skilled hands, sharp chisels, and an obsession with perfect joinery.
                </p>
            </div>

            <div className="bg-[#F3F2ED] p-8 rounded-[2rem] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 group cursor-default">
                <div className="w-12 h-12 bg-white text-[#1A1A1A] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                   <Timer size={20} />
                </div>
                <h3 className="text-xl font-bold mb-3">Built for a Lifetime</h3>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-300">
                   We stand behind our work. Every piece comes with a lifetime structural warranty against defects.
                </p>
            </div>
        </div>

        <div className="mt-20 border-t border-stone-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-stone-500 font-medium">Interested in our process?</p>
           <button 
            onClick={scrollToContact}
            className="text-[#1A1A1A] font-bold text-lg flex items-center gap-2 hover:opacity-70 transition-opacity"
           >
              Book a workshop tour <ArrowUpRight size={20} />
           </button>
        </div>

      </div>
    </section>
  );
};