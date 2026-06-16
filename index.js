import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scissors, Clock, User, ShoppingBag, Check, 
  MessageSquare, Menu, X, ArrowRight, Star 
} from 'lucide-react';

// YOUR BUSINESS DETAILS
const WHATSAPP_NUMBER = "971507518985";
const SHOP_NAME = "AUREUM & CO.";

export default function AureumLuxuryWebsite() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({ service: null, barber: null, time: null });
  const [cart, setCart] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- DATA ---
  const SERVICES = [
    { id: 1, name: "The Aureum Cut", price: 250, time: "45m" },
    { id: 2, name: "Royal Beard Design", price: 180, time: "30m" },
    { id: 3, name: "The Executive (Full Works)", price: 500, time: "90m" }
  ];

  const BARBERS = [
    { id: 1, name: "Marco", role: "Master Barber", img: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=200" },
    { id: 2, name: "Yusuf", role: "Senior Stylist", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" }
  ];

  const PRODUCTS = [
    { id: 101, name: "Oud & Sandalwood Pomade", price: 145, img: "https://images.unsplash.com/photo-1590156221122-c748e7892b07?w=300" },
    { id: 102, name: "Signature Beard Oil", price: 190, img: "https://images.unsplash.com/photo-1626285861696-9f0bf5a49c6d?w=300" }
  ];

  // --- LOGIC ---
  const handleWhatsAppAction = (type: 'booking' | 'inquiry') => {
    let message = "";
    if (type === 'booking') {
      const items = cart.map(p => `- ${p.name}`).join('%0A');
      message = `*NEW RESERVATION*%0A%0A*Service:* ${booking.service?.name}%0A*Barber:* ${booking.barber?.name}%0A*Time:* ${booking.time}%0A%0A*Products:*%0A${items || "None"}%0A%0A_Please confirm._`;
    } else {
      message = "Hello! I would like to inquire about your premium grooming services.";
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen font-sans selection:bg-[#C5A059] selection:text-black">
      <Head>
        <title>{SHOP_NAME} | Premium Grooming</title>
      </Head>

      {/* --- NAVIGATION --- */}
      <nav className={`fixed w-full z-50 transition-all duration-500 px-6 py-4 ${isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-serif tracking-[0.3em]">{SHOP_NAME}</div>
          <button onClick={() => handleWhatsAppAction('inquiry')} className="bg-[#C5A059] text-black px-5 py-2 text-[10px] font-bold tracking-widest hover:bg-white transition-all">
            CONCIERGE
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-black">
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2000" className="w-full h-full object-cover opacity-40 grayscale" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
        </div>
        <div className="relative z-10 text-center space-y-6">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl md:text-8xl font-serif">
            The Gold <br /> <span className="text-[#C5A059]">Standard</span>
          </motion.h1>
          <p className="text-gray-400 tracking-[0.2em] text-xs uppercase">Dubai's Most Exclusive Grooming Society</p>
          <div className="pt-8">
            <a href="#book" className="bg-white text-black px-10 py-5 text-[10px] font-bold tracking-[0.3em] hover:bg-[#C5A059] transition-all">
              RESERVE YOUR CHAIR
            </a>
          </div>
        </div>
      </section>

      {/* --- BOOKING & SHOP SECTION --- */}
      <section id="book" className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* LEFT: BOOKING SCHEDULER */}
        <div className="lg:col-span-2 space-y-12 bg-[#0F0F0F] p-8 border border-white/5">
          <header>
            <h2 className="text-3xl font-serif mb-2">Schedule Session</h2>
            <div className="flex gap-2">
              {[1, 2, 3].map(i => <div key={i} className={`h-1 w-8 ${step >= i ? 'bg-[#C5A059]' : 'bg-white/10'}`} />)}
            </div>
          </header>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <p className="text-[10px] tracking-widest text-gray-500 uppercase">Select Service</p>
                {SERVICES.map(s => (
                  <button key={s.id} onClick={() => {setBooking({...booking, service: s}); setStep(2);}} className="w-full flex justify-between p-6 border border-white/5 hover:border-[#C5A059]/50 transition-all bg-black/40 group">
                    <span className="font-serif group-hover:text-[#C5A059] transition-colors">{s.name}</span>
                    <span className="text-[#C5A059]">{s.price} AED</span>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <p className="text-[10px] tracking-widest text-gray-500 uppercase">Select Barber</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BARBERS.map(b => (
                    <button key={b.id} onClick={() => {setBooking({...booking, barber: b}); setStep(3);}} className="flex items-center gap-4 p-4 border border-white/5 hover:border-[#C5A059] transition-all">
                      <img src={b.img} className="w-12 h-12 rounded-full grayscale" alt={b.name} />
                      <div className="text-left">
                        <p className="font-serif">{b.name}</p>
                        <p className="text-[8px] text-[#C5A059] uppercase">{b.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="bg-white/5 p-6 space-y-3">
                  <div className="flex justify-between text-xs"><span className="text-gray-500">Service:</span><span>{booking.service?.name}</span></div>
                  <div className="flex justify-between text-xs"><span className="text-gray-500">Specialist:</span><span>{booking.barber?.name}</span></div>
                  <div className="flex justify-between text-xs font-bold text-[#C5A059]"><span className="uppercase tracking-widest">Total:</span><span>{booking.service?.price} AED</span></div>
                </div>
                <button onClick={() => handleWhatsAppAction('booking')} className="w-full bg-[#25D366] text-black py-4 font-black text-[10px] tracking-widest flex items-center justify-center gap-2">
                  <MessageSquare size={16} /> CONFIRM VIA WHATSAPP
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: THE BOUTIQUE */}
        <div className="space-y-8">
          <h3 className="text-2xl font-serif">Boutique</h3>
          <div className="space-y-4">
            {PRODUCTS.map(p => (
              <div key={p.id} className="flex gap-4 p-4 bg-[#0F0F0F] border border-white/5 items-center">
                <img src={p.img} className="w-16 h-16 object-cover grayscale" alt={p.name} />
                <div className="flex-1">
                  <p className="text-xs font-serif">{p.name}</p>
                  <p className="text-[10px] text-[#C5A059]">{p.price} AED</p>
                </div>
                <button 
                  onClick={() => setCart([...cart, p])}
                  className="p-2 border border-white/10 hover:bg-[#C5A059] hover:text-black transition-all"
                >
                  <ShoppingBag size={14} />
                </button>
              </div>
            ))}
          </div>
          
          {cart.length > 0 && (
            <div className="p-6 bg-[#C5A059]/10 border border-[#C5A059]/20">
              <p className="text-[10px] font-bold uppercase mb-4">Grooming Bag</p>
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between text-[10px] mb-2 font-serif uppercase tracking-widest">
                  <span>{item.name}</span>
                  <span>{item.price} AED</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 border-t border-white/5 text-center space-y-6">
        <div className="text-xl font-serif tracking-[0.4em]">{SHOP_NAME}</div>
        <div className="text-gray-600 text-[8px] tracking-[0.5em] uppercase">
          Business Bay, Dubai • +971 50 751 8985
        </div>
      </footer>

      {/* STICKY WHATSAPP */}
      <button 
        onClick={() => handleWhatsAppAction('inquiry')}
        className="fixed bottom-6 right-6 bg-[#25D366] p-4 rounded-full shadow-2xl z-50 hover:scale-110 transition-transform"
      >
        <MessageSquare color="white" size={24} />
      </button>
    </div>
  );
}
