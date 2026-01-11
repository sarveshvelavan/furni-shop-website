import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-12 bg-[#E5E3DC] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F3F2ED] skew-x-12 translate-x-20 z-0 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Contact Info & Map Card */}
          <div className="w-full md:w-1/2 flex flex-col">
            <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] mb-6 tracking-tight">
              let's craft <br/> something <span className="text-stone-500">together.</span>
            </h2>
            <p className="text-lg text-stone-600 mb-12 max-w-md leading-relaxed">
              Visit our showroom to feel the texture of our wood and discuss your bespoke requirements with our master craftsmen.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-white p-2 rounded-full shadow-sm text-[#1A1A1A]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">Showroom</h4>
                    <p className="text-stone-600 text-sm">124 Artisan Avenue<br/>Design District, NY 10012</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-white p-2 rounded-full shadow-sm text-[#1A1A1A]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">Phone</h4>
                    <p className="text-stone-600 text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-white p-2 rounded-full shadow-sm text-[#1A1A1A]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">Email</h4>
                    <p className="text-stone-600 text-sm">hello@woodcraft.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-white p-2 rounded-full shadow-sm text-[#1A1A1A]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">Hours</h4>
                    <p className="text-stone-600 text-sm">Mon-Fri: 9am - 6pm<br/>Sat: 10am - 4pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Map Visual */}
            <div className="mt-auto relative rounded-[2rem] overflow-hidden aspect-[16/9] shadow-xl group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop" 
                alt="Map Location" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">Open Now</span>
                <ArrowRight size={14} className="ml-2" />
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="w-full md:w-1/2 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-stone-200/50 relative">
            <h3 className="text-2xl font-bold mb-8">Send us a message</h3>
            
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-2xl font-bold text-[#1A1A1A] mb-2">Message Sent!</h4>
                <p className="text-stone-500">Thank you for reaching out. We'll get back to you shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-sm font-bold border-b border-[#1A1A1A] pb-1 hover:opacity-60 transition-opacity"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-stone-500">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full bg-[#F9F9F9] border-b-2 border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all rounded-t-lg"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-stone-500">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full bg-[#F9F9F9] border-b-2 border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all rounded-t-lg"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-stone-500">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full bg-[#F9F9F9] border-b-2 border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all rounded-t-lg appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a topic</option>
                    <option value="bespoke">Bespoke Inquiry</option>
                    <option value="order">Order Status</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-stone-500">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-[#F9F9F9] border-b-2 border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-all rounded-t-lg resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1A1A1A] text-white rounded-full py-4 font-bold text-sm tracking-wide hover:bg-black transition-all hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>Send Message <Send size={16} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};