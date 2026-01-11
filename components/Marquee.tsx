import React from 'react';
import { Sparkles } from 'lucide-react';

export const Marquee: React.FC = () => {
  const text = "bespoke + natural + timeless + crafted + ";
  
  return (
    <div className="w-full bg-[#1A1A1A] text-[#F3F2ED] py-6 md:py-10 overflow-hidden whitespace-nowrap relative border-y border-stone-800">
      <div className="inline-block animate-marquee">
        <div className="flex items-center">
            {Array(8).fill(null).map((_, i) => (
                <span key={i} className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mx-4 md:mx-8 flex items-center gap-4 md:gap-8">
                    {i % 2 === 0 ? 'bespoke' : 'collection'} 
                    <Sparkles className="w-6 h-6 md:w-10 md:h-10 text-stone-500" />
                </span>
            ))}
        </div>
      </div>
    </div>
  );
};