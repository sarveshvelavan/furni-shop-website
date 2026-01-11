import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Collection } from './components/Collection';
import { Featured } from './components/Featured';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';

function App() {
  // Simple scroll progress effect could be added here
  useEffect(() => {
    const handleScroll = () => {
      // Future implementation: Scroll triggers
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F2ED] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-white">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Collection />
        <Featured />
        <Contact />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;