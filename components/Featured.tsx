import React, { useState, useMemo } from 'react';
import { ArrowUpRight, X, Sparkles, Send, Loader2, Check, Heart } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

export const Featured: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAdded, setIsAdded] = useState(false);
  
  // Wishlist State
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('woodcraft_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [viewingWishlist, setViewingWishlist] = useState(false);

  // Derive categories from products
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  }, []);

  // Filter products based on active category or wishlist
  const displayProducts = useMemo(() => {
    if (viewingWishlist) {
        return PRODUCTS.filter(p => wishlist.includes(p.id));
    }
    if (activeCategory === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory, viewingWishlist, wishlist]);

  // Local AI Chat State for the specific product interaction
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState<{ role: string, text: string }[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  const toggleWishlist = (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    setWishlist(prev => {
      const newWishlist = prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      localStorage.setItem('woodcraft_wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setAiMessages([]);
    setIsAiOpen(false);
    setAiInput('');
    setIsAdded(false);
  };

  const closeProduct = () => {
    setSelectedProduct(null);
  };

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => {
        setIsAdded(false);
    }, 2000);
  };

  const handleAiAsk = async () => {
    if (!aiInput.trim() || !selectedProduct) return;

    const userText = aiInput;
    const historyForApi = aiMessages; 
    
    setAiInput('');
    setIsAiLoading(true);
    setAiMessages(prev => [...prev, { role: 'user', text: userText }]);

    try {
      const response = await sendMessageToGemini(historyForApi, userText);
      setAiMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (e) {
      console.error(e);
      setAiMessages(prev => [...prev, { role: 'model', text: "I'm having a little trouble connecting to the design studio. Please ask again." }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <section id="featured" className="py-20 px-4 md:px-12 bg-[#F3F2ED] relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A]">Featured Products</h2>
            <button 
              onClick={() => setActiveCategory('All')} 
              className="hidden md:flex items-center gap-2 text-sm font-bold border-b border-[#1A1A1A] pb-1 hover:opacity-60 transition-opacity"
            >
                View all items <ArrowUpRight size={14} />
            </button>
        </div>

        {/* Category & Wishlist Filters */}
        <div className="flex flex-wrap gap-3 mb-10 items-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setViewingWishlist(false);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat && !viewingWishlist
                  ? 'bg-[#1A1A1A] text-white shadow-lg scale-105'
                  : 'bg-white text-stone-500 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="w-px h-6 bg-stone-300 mx-2 hidden md:block"></div>
          <button
              onClick={() => {
                setViewingWishlist(true);
                setActiveCategory('');
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                viewingWishlist
                  ? 'bg-red-50 text-red-600 border border-red-200 shadow-lg scale-105'
                  : 'bg-white text-stone-500 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              <Heart size={14} className={viewingWishlist ? "fill-current" : ""} /> Wishlist ({wishlist.length})
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[400px]">
            {displayProducts.map((product) => (
                <div 
                    key={product.id} 
                    onClick={() => openProduct(product)}
                    className="group bg-white rounded-[2rem] p-4 border border-stone-200 hover:border-stone-400 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer animate-in fade-in slide-in-from-bottom-4"
                >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-stone-50">
                        {/* Wishlist Button */}
                        <button 
                            onClick={(e) => toggleWishlist(e, product.id)}
                            className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm z-10 hover:scale-110 transition-transform duration-200"
                        >
                            <Heart 
                                size={16} 
                                className={`${wishlist.includes(product.id) ? "fill-red-500 text-red-500" : "text-stone-400"}`} 
                            />
                        </button>
                        
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                        <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            <ArrowUpRight size={16} />
                        </button>
                    </div>
                    <div className="px-2 pb-2">
                        <h3 className="font-bold text-lg text-[#1A1A1A]">{product.name}</h3>
                        <div className="flex justify-between items-center mt-1">
                            <span className="text-sm text-stone-500">{product.category}</span>
                            <span className="text-sm font-semibold">${product.price}</span>
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Empty State */}
            {displayProducts.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center text-stone-400 py-12">
                {viewingWishlist ? (
                    <>
                        <Heart size={48} className="mb-4 text-stone-300" />
                        <p className="font-medium text-stone-500">Your wishlist is empty.</p>
                        <p className="text-sm mt-2">Start adding items you love!</p>
                        <button 
                            onClick={() => { setViewingWishlist(false); setActiveCategory('All'); }}
                            className="mt-6 text-sm underline hover:text-[#1A1A1A] transition-colors"
                        >
                            Browse collection
                        </button>
                    </>
                ) : (
                    <>
                        <Sparkles size={48} className="mb-4 opacity-20" />
                        <p>No products found in this category.</p>
                    </>
                )}
              </div>
            )}
        </div>
        
        <div className="mt-12 text-center md:hidden">
             <button className="bg-[#1A1A1A] text-white px-8 py-3 rounded-full text-sm font-bold">
                View all items
            </button>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={closeProduct} />
            <div className="bg-white rounded-[2rem] w-full max-w-5xl h-[85vh] md:h-[700px] shadow-2xl overflow-hidden relative flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300">
                <button 
                    onClick={closeProduct}
                    className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-colors shadow-sm"
                >
                    <X size={20} />
                </button>

                {/* Left: Image */}
                <div className="w-full md:w-1/2 h-[40%] md:h-full bg-stone-100 relative">
                    <img 
                        src={selectedProduct.image} 
                        alt={selectedProduct.name} 
                        className="w-full h-full object-cover" 
                    />
                    {/* Modal Wishlist Button */}
                    <button 
                        onClick={(e) => toggleWishlist(e, selectedProduct.id)}
                        className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-md z-10 hover:scale-105 transition-transform"
                    >
                        <Heart 
                            size={20} 
                            className={`${wishlist.includes(selectedProduct.id) ? "fill-red-500 text-red-500" : "text-stone-400"}`} 
                        />
                    </button>
                </div>

                {/* Right: Details */}
                <div className="w-full md:w-1/2 h-[60%] md:h-full p-8 md:p-12 overflow-y-auto flex flex-col bg-white">
                    <div className="mb-auto">
                        <span className="text-stone-500 uppercase tracking-wider text-xs font-bold">{selectedProduct.category}</span>
                        <h2 className="text-3xl md:text-4xl font-black text-[#1A1A1A] mt-2 mb-4">{selectedProduct.name}</h2>
                        <p className="text-2xl font-medium text-[#1A1A1A] mb-6">${selectedProduct.price}</p>
                        <p className="text-stone-600 leading-relaxed mb-8">{selectedProduct.description} Crafted with precision and care, this piece embodies the essence of modern organic design. Perfect for bringing warmth and character to your space.</p>
                        
                        <button 
                            onClick={handleAddToCart}
                            disabled={isAdded}
                            className={`w-full py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 mb-8 ${
                                isAdded ? 'bg-stone-800 text-white scale-95' : 'bg-[#1A1A1A] text-white hover:bg-black'
                            }`}
                        >
                            {isAdded ? (
                                <span className="animate-in fade-in slide-in-from-bottom-2 flex items-center gap-2">
                                    Added to Cart <Check size={18} />
                                </span>
                            ) : (
                                <>Add to Cart <ArrowUpRight size={18} /></>
                            )}
                        </button>
                    </div>

                    {/* AI Section */}
                    <div className="pt-6 border-t border-stone-100">
                        {!isAiOpen ? (
                            <button 
                                onClick={() => setIsAiOpen(true)}
                                className="w-full bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-600 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 group"
                            >
                                <Sparkles size={18} className="text-yellow-500 group-hover:scale-110 transition-transform" />
                                Ask Woody about styling this
                            </button>
                        ) : (
                            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex flex-col h-[300px] animate-in slide-in-from-bottom-5 duration-300">
                                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-stone-200/50 justify-between">
                                    <div className="flex items-center gap-2">
                                        <Sparkles size={14} className="text-yellow-500" />
                                        <span className="text-xs font-bold text-stone-500 uppercase">Design Assistant</span>
                                    </div>
                                    <button onClick={() => setIsAiOpen(false)} className="text-stone-400 hover:text-stone-600">
                                        <X size={14} />
                                    </button>
                                </div>
                                
                                <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-2 scrollbar-thin">
                                    {aiMessages.length === 0 && (
                                        <p className="text-sm text-stone-500 italic">
                                            How would you like to style the {selectedProduct.name}? Ask me about colors, placement, or pairings.
                                        </p>
                                    )}
                                    {aiMessages.map((msg, i) => (
                                        <div key={i} className={`text-sm p-3 rounded-xl ${msg.role === 'user' ? 'bg-white ml-8 shadow-sm text-right' : 'bg-[#E5E3DC] mr-8 text-left'}`}>
                                            {msg.text}
                                        </div>
                                    ))}
                                    {isAiLoading && (
                                        <div className="flex justify-start">
                                            <div className="bg-[#E5E3DC] p-2 rounded-xl rounded-tl-none">
                                                <Loader2 size={16} className="animate-spin text-stone-500" />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    <input 
                                        className="flex-1 bg-white border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-400 placeholder:text-stone-400"
                                        placeholder="Ask about this product..."
                                        value={aiInput}
                                        onChange={(e) => setAiInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAiAsk()}
                                        autoFocus
                                    />
                                    <button 
                                        onClick={handleAiAsk}
                                        disabled={isAiLoading || !aiInput.trim()}
                                        className="bg-[#1A1A1A] text-white p-2 rounded-lg hover:opacity-80 disabled:opacity-50 transition-opacity"
                                    >
                                        <Send size={16} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      )}
    </section>
  );
};