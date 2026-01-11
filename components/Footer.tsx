import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-stone-400 py-16 px-4 md:px-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
                <span className="text-4xl font-black text-white tracking-tighter block mb-6">W</span>
                <p className="text-sm leading-relaxed mb-6">
                    Crafting memories through wood and design. Bespoke furniture for the modern soul.
                </p>
                <div className="flex gap-4">
                    <Instagram size={20} className="hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-pointer" />
                    <Twitter size={20} className="hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-pointer" />
                    <Facebook size={20} className="hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-pointer" />
                </div>
            </div>

            <div className="col-span-1">
                <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-6">Company</h4>
                <ul className="space-y-3 text-sm">
                    <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors text-left">About</button></li>
                    <li><button className="hover:text-white transition-colors text-left">Careers</button></li>
                    <li><button className="hover:text-white transition-colors text-left">Sustainability</button></li>
                    <li><button className="hover:text-white transition-colors text-left">Press</button></li>
                </ul>
            </div>

            <div className="col-span-1">
                <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-6">Support</h4>
                <ul className="space-y-3 text-sm">
                    <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors text-left">Contact Us</button></li>
                    <li><button className="hover:text-white transition-colors text-left">Shipping</button></li>
                    <li><button className="hover:text-white transition-colors text-left">Returns</button></li>
                    <li><button className="hover:text-white transition-colors text-left">FAQ</button></li>
                </ul>
            </div>

            <div className="col-span-1">
                <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-6">Newsletter</h4>
                <p className="text-xs mb-4">Don't miss out on the latest drops.</p>
                <div className="flex flex-col gap-2">
                    <input type="email" placeholder="Email address" className="bg-stone-900 border border-stone-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-stone-600" />
                    <button className="bg-white text-black text-xs font-bold py-2 rounded-lg hover:bg-stone-200 transition-colors">SUBSCRIBE</button>
                </div>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-stone-800 text-xs">
            <p>&copy; 2024 Woodcraft Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <button className="hover:text-white">Privacy Policy</button>
                <button className="hover:text-white">Terms of Service</button>
            </div>
        </div>
      </div>
    </footer>
  );
};