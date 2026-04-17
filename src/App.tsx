/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, X, Menu, Phone, MapPin, Instagram, Facebook, Star, ChevronRight } from 'lucide-react';

// --- Types ---
type Category = 'all' | 'cosmetic' | 'jewellery';

interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  rating: number;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: 'j4',
    name: 'Royal Ruby Heritage Set',
    category: 'jewellery',
    price: 3500,
    image: 'https://storage.googleapis.com/temp-bucket-ais-prod/onj2226dvjnymy7uzabekc/1614748119-0.png',
    description: 'A grand traditional gold-plated set featuring intricate carvings and deep ruby-red stones.',
    rating: 5.0,
  },
  {
    id: 'j5',
    name: 'Emerald Bridal Choker',
    category: 'jewellery',
    price: 4200,
    image: 'https://storage.googleapis.com/temp-bucket-ais-prod/onj2226dvjnymy7uzabekc/1614748119-1.png',
    description: 'Exquisite silver-tone bridal necklace studded with shimmering crystals and emerald-green drops.',
    rating: 4.9,
  },
  {
    id: 'j6',
    name: 'Polki Pastel Choker',
    category: 'jewellery',
    price: 2800,
    image: 'https://storage.googleapis.com/temp-bucket-ais-prod/onj2226dvjnymy7uzabekc/1614748119-2.png',
    description: 'Elegant kundan polki work with pastel bead accents for a sophisticated ethnic look.',
    rating: 4.8,
  },
  {
    id: 'c1',
    name: 'Silk Elixir Foundation',
    category: 'cosmetic',
    price: 450,
    image: 'https://picsum.photos/seed/cosmetic1/600/800',
    description: 'A weightless, long-wearing foundation that provides medium-to-full coverage.',
    rating: 4.8,
  },
  {
    id: 'j1',
    name: 'Ethereal Pearl Necklace',
    category: 'jewellery',
    price: 1200,
    image: 'https://picsum.photos/seed/jewel1/600/800',
    description: 'Hand-picked freshwater pearls set in 18k gold-plated sterling silver.',
    rating: 4.9,
  },
  {
    id: 'c2',
    name: 'Velvet Rose Lipstick',
    category: 'cosmetic',
    price: 280,
    image: 'https://picsum.photos/seed/cosmetic2/600/800',
    description: 'Highly pigmented matte lipstick that feels as soft as velvet on your lips.',
    rating: 4.7,
  },
  {
    id: 'j2',
    name: 'Minimalist Gold Hoops',
    category: 'jewellery',
    price: 850,
    image: 'https://picsum.photos/seed/jewel2/600/800',
    description: 'Clean, sculptural gold hoops for everyday elegance.',
    rating: 4.6,
  },
  {
    id: 'c3',
    name: 'Midnight Glow Highlighter',
    category: 'cosmetic',
    price: 350,
    image: 'https://picsum.photos/seed/cosmetic3/600/800',
    description: 'Catch the light with this ultra-fine, shimmering pressed powder.',
    rating: 4.9,
  },
  {
    id: 'j3',
    name: 'Azure Raindrop Earrings',
    category: 'jewellery',
    price: 1500,
    image: 'https://picsum.photos/seed/jewel3/600/800',
    description: 'Stunning sapphire-colored stones suspended in delicate filigree.',
    rating: 4.5,
  },
];

// --- Components ---

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCartItems(prev => [...prev, product]);
    setCartCount(prev => prev + 1);
    // Optional: open cart on add
    // setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    setCartCount(prev => prev - 1);
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-brand-cream lg:p-[20px] selection:bg-brand-accent selection:text-white">
      <div className="lg:grid lg:grid-cols-[320px_1fr] bg-brand-cream min-h-[calc(100vh-40px)]">
        
        {/* --- Sidebar --- */}
        <aside className="p-10 border-r border-brand-dark/10 flex flex-col justify-between h-full bg-brand-cream">
          <div className="space-y-16">
            <div className="brand-section">
              <h1 className="serif text-[42px] leading-none font-normal tracking-tight uppercase text-brand-dark">
                JA<span className="text-brand-accent font-bold">COSMETIC</span>
              </h1>
              <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-accent mt-3">
                Fine Jewellery & Cosmetics Hub
              </p>
            </div>

            <nav>
              <ul className="space-y-6">
                {[
                  { id: 'all', label: 'All Collections' },
                  { id: 'cosmetic', label: 'Makeup & Beauty' },
                  { id: 'jewellery', label: 'Luxe Jewellery' },
                ].map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setActiveCategory(cat.id as Category)}
                      className={`text-xs font-bold uppercase tracking-widest transition-all hover:opacity-100 ${
                        activeCategory === cat.id ? 'text-brand-accent border-l-2 border-brand-accent pl-2 opacity-100' : 'text-brand-dark opacity-60'
                      }`}
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
                <li><a href="#" className="text-xs font-bold uppercase tracking-widest text-brand-dark opacity-60 hover:opacity-100">Skincare Rituals</a></li>
                <li><a href="#" className="text-xs font-bold uppercase tracking-widest text-brand-dark opacity-60 hover:opacity-100">New Arrivals</a></li>
              </ul>
            </nav>

            <div className="relative mt-12">
              <input
                type="text"
                placeholder="SEARCH BEAUTY..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b border-brand-accent py-3 text-xs uppercase tracking-widest focus:outline-none focus:border-brand-dark transition-colors placeholder:text-brand-accent/30 text-brand-accent"
              />
              <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-accent" size={14} />
            </div>
          </div>

          <div className="mt-20 pt-10 border-t border-brand-dark/10 hidden lg:block">
            <h5 className="text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-4">Our Essence</h5>
            <p className="text-sm font-light leading-relaxed text-brand-dark/70">
              Preserving traditional artistry while embracing modern beauty standards. Curated exclusively for you.
            </p>
          </div>
        </aside>

        {/* --- Main Content --- */}
        <main className="p-10 flex flex-col gap-12 bg-white rounded-[32px] m-4 shadow-sm overflow-hidden">
          
          {/* --- Gallery Header --- */}
          <header className="flex justify-between items-end border-b border-brand-accent/20 pb-6">
            <h2 className="italic-serif text-3xl font-normal text-brand-dark">
              {activeCategory === 'all' ? 'Featured Essentials' : `${activeCategory} Edit`}
            </h2>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 bg-brand-accent text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-dark transition-colors"
            >
              My Bag / {cartCount.toString().padStart(2, '0')}
            </button>
          </header>

          {/* --- Product Grid --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(product => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-brand-cream/30 p-6 flex flex-col group relative rounded-2xl transition-all hover:shadow-lg border border-transparent hover:border-brand-accent/10"
                >
                  {product.rating > 4.8 && (
                    <span className="absolute top-10 right-10 bg-brand-accent text-white px-3 py-1.5 text-[9px] uppercase tracking-widest z-10 font-bold rounded-full">
                      Must Have
                    </span>
                  )}
                  <div className="aspect-[3/4] bg-white mb-8 overflow-hidden relative rounded-xl border border-brand-accent/5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-accent/0 group-hover:bg-brand-accent/5 transition-colors"></div>
                    <button
                      onClick={() => addToCart(product)}
                      className="absolute bottom-6 right-6 bg-brand-accent text-white p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="text-[15px] font-bold tracking-tight text-brand-dark group-hover:text-brand-accent transition-colors">{product.name}</h3>
                      <p className="italic-serif text-sm text-brand-dark/40">{product.category}</p>
                    </div>
                    <span className="serif text-xl font-bold text-brand-accent">₹{product.price}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* --- Empty State --- */}
          {filteredProducts.length === 0 && (
            <div className="flex-grow flex flex-col items-center justify-center py-20">
              <p className="italic-serif text-2xl text-brand-accent/30">Nothing to display in this beauty edit.</p>
              <button 
                onClick={() => {setSearchQuery(''); setActiveCategory('all');}}
                className="mt-6 text-[10px] font-bold uppercase tracking-widest border-b border-brand-accent pb-1 text-brand-accent"
              >
                Reset Search
              </button>
            </div>
          )}

          {/* --- Footer Info --- */}
          <footer className="mt-auto pt-10 border-t border-brand-accent/10 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">Visit Our Hub</h4>
              <p className="italic-serif text-[15px] text-brand-dark/80 leading-relaxed">
                Laharpur - 261135<br />
                Sitapur, Uttar Pradesh
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">JACOSMETIC Hub</h4>
              <p className="italic-serif text-[15px] text-brand-dark/80 leading-relaxed font-normal">
                +91 94501 03367<br />
                hello@jacosmetic.co
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* --- Cart Sidebar --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-accent/10 backdrop-blur-[4px] z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col p-8 border-l border-brand-accent/10"
            >
              <div className="flex justify-between items-center border-b border-brand-accent pb-8 mb-8">
                <h4 className="serif text-3xl font-normal tracking-tight text-brand-accent">My Beauty Bag</h4>
                <button onClick={() => setIsCartOpen(false)} className="text-brand-dark hover:text-brand-accent transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto space-y-8 pr-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <p className="italic-serif text-xl font-light text-brand-accent/30">Your bag is empty.</p>
                  </div>
                ) : (
                  cartItems.map((item, index) => (
                    <motion.div key={`${item.id}-${index}`} className="flex gap-6 group">
                      <div className="w-24 aspect-[3/4] bg-brand-cream p-2 rounded-xl">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h5 className="text-[15px] font-bold tracking-tight text-brand-dark">{item.name}</h5>
                            <button onClick={() => removeFromCart(index)} className="text-brand-dark/20 hover:text-brand-accent">
                              <X size={14} />
                            </button>
                          </div>
                          <p className="italic-serif text-sm text-brand-accent/60 mt-1">{item.category}</p>
                        </div>
                        <p className="serif text-xl font-bold text-brand-accent">₹{item.price}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="pt-8 border-t border-brand-accent mt-8">
                  <div className="flex justify-between items-end mb-8">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">Subtotal</span>
                    <span className="serif text-4xl text-brand-accent">₹{totalAmount}</span>
                  </div>
                  <button className="w-full py-5 bg-brand-accent text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-brand-dark transition-colors rounded-xl shadow-lg shadow-brand-accent/20">
                    Go to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
