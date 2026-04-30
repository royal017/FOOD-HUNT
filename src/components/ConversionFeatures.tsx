import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin } from 'lucide-react';

const RECENT_ORDERS = [
  { item: 'The Signature Hunt Burger', time: '2 mins ago', location: 'Downtown', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format&fit=crop' },
  { item: 'Loaded Truffle Fries', time: 'Just now', location: 'Westside', image: 'https://images.unsplash.com/photo-1576107248166-cb295e84afc4?q=80&w=200&auto=format&fit=crop' },
  { item: 'Inferno Chicken Combo', time: '5 mins ago', location: 'Uptown', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=200&auto=format&fit=crop' },
];

export function RecentOrderNotification() {
  const [currentOrder, setCurrentOrder] = useState<number | null>(null);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setCurrentOrder(index);
      
      // Hide after 4 seconds
      setTimeout(() => {
        setCurrentOrder(null);
      }, 4000);

      index = (index + 1) % RECENT_ORDERS.length;
    }, 15000); // Show every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {currentOrder !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: -50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: -50 }}
          className="fixed bottom-24 left-4 z-50 bg-brand-dark border border-white/10 rounded-2xl p-3 shadow-2xl flex items-center gap-4 max-w-[300px]"
        >
          <img 
            src={RECENT_ORDERS[currentOrder].image} 
            alt={RECENT_ORDERS[currentOrder].item} 
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="text-[10px] text-brand-orange uppercase font-bold tracking-wider mb-0.5">
              Someone just ordered
            </div>
            <div className="text-sm font-semibold truncate">
              {RECENT_ORDERS[currentOrder].item}
            </div>
            <div className="text-[11px] text-neutral-400 flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" /> {RECENT_ORDERS[currentOrder].location} • {RECENT_ORDERS[currentOrder].time}
            </div>
          </div>
          <button 
            onClick={() => setCurrentOrder(null)} 
            className="text-neutral-500 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger when mouse leaves the top of the viewport
      if (e.clientY <= 0 && !hasShown) {
        setShow(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm"
            onClick={() => setShow(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-brand-dark border border-brand-orange/30 rounded-3xl p-8 max-w-md w-full shadow-2xl shadow-brand-orange/10 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-orange to-brand-gold"></div>
            
            <button 
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white bg-white/5 rounded-full p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="text-6xl mb-4">🤤</div>
              <h2 className="text-3xl font-display font-black mb-2">Wait! Leaving so soon?</h2>
              <p className="text-lg text-neutral-300 mb-6 font-medium">
                Here's <span className="text-brand-orange font-bold">20% OFF</span> your order right now. Don't let hunger win!
              </p>
              
              <div className="bg-brand-black border border-white/10 rounded-xl p-4 mb-6 select-all cursor-text text-xl font-mono text-center tracking-widest text-brand-gold font-bold">
                CRAVE20
              </div>

              <button 
                onClick={() => setShow(false)}
                className="w-full bg-brand-orange hover:bg-brand-orange-light text-brand-black font-bold py-4 rounded-xl transition-colors mb-3"
              >
                Apply & Order Now
              </button>
              <button 
                onClick={() => setShow(false)}
                className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                No thanks, I like paying full price
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
