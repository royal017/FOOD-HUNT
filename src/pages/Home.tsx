import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, Flame, Clock, Star, TrendingUp, HandPlatter, 
  ChevronRight, Apple, Play, Gift, MapPin, Search, Plus
} from "lucide-react";
import { useState } from "react";

// --- Data ---
const BEST_SELLERS = [
  {
    id: 1,
    name: "The Signature Hunt Burger",
    price: 14.99,
    description: "Double smashed patty, caramelized onions, house sauce, melted American cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1999&auto=format&fit=crop",
    tags: ["Popular", "Spicy option"]
  },
  {
    id: 2,
    name: "Loaded Truffle Fries",
    price: 8.99,
    description: "Crispy fries, truffle oil, parmesan, garlic aioli drizzle.",
    image: "https://images.unsplash.com/photo-1576107248166-cb295e84afc4?q=80&w=2670&auto=format&fit=crop",
    tags: ["Fan Favorite"]
  },
  {
    id: 3,
    name: "Inferno Chicken Combo",
    price: 16.99,
    description: "Nashville style hot chicken sandwich with Cajun fries and drink.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2670&auto=format&fit=crop",
    tags: ["Spicy", "Combo"]
  },
  {
    id: 4,
    name: "Grilled Chicken Wrap",
    price: 11.99,
    description: "Char-grilled chicken, fresh greens, avocado, ranch dressing in a warm tortilla.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2564&auto=format&fit=crop",
    tags: []
  },
];

const COMBOS = [
  { name: "Meal for One", price: 18.99, save: "15%", desc: "1 Main, 1 Side, 1 Drink." },
  { name: "Duo Combo", price: 32.99, save: "20%", desc: "2 Mains, 2 Sides, 2 Drinks." },
  { name: "Family Feast", price: 54.99, save: "25%", desc: "4 Mains, Family Fries, 4 Drinks." },
  { name: "Game Night Pack", price: 42.99, save: "20%", desc: "20 Wings, Large Fries, 4 Drinks." },
];

const TESTIMONIALS = [
  { text: "Best late-night food in town. Saved me during finals week!", author: "Sarah T.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
  { text: "Always hot and fast. The signature burger is out of this world.", author: "Mike R.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike" },
  { text: "Dangerously good fries. I order Foodhunt at least twice a week.", author: "Emily C.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" },
];

const FAQS = [
  { q: "What are your delivery times?", a: "We deliver 11 AM to 3 AM, 7 days a week." },
  { q: "Is pickup available?", a: "Yes, you can select pickup at checkout from our cloud kitchens." },
  { q: "Do you cater to allergies?", a: "Yes, full allergen info is available on our menu items." },
];

// --- Sections ---

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden w-full">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop" 
          alt="Gourmet Burger" 
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-2 rounded-full border border-brand-orange/30 backdrop-blur-sm"
          >
            <Flame className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide uppercase">Hot food delivered fast</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-display font-black leading-[1.1] tracking-tighter"
          >
            Hunt Down Your <span className="text-gradient">Cravings.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-300 max-w-lg leading-relaxed"
          >
            Your next favorite meal is here. Made fresh to order, delivered piping hot to your door in minutes.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <Link to="/order" className="bg-brand-orange hover:bg-brand-orange-light text-brand-black font-bold text-lg py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-transform hover:scale-105 focus:scale-95">
              Order Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/menu" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold text-lg py-4 px-8 rounded-full flex items-center justify-center transition-colors">
              View Menu
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-6 pt-8 text-sm text-neutral-400 font-medium"
          >
            <div className="flex items-center gap-2"><Star className="w-4 h-4 text-brand-gold fill-brand-gold" /> 4.8 Local Rating</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-brand-orange" /> Fast Checkout</div>
            <div className="hidden sm:flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-orange" /> Top Rated Locally</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialProofStrip() {
  return (
    <div className="bg-brand-orange text-brand-black py-4 overflow-hidden flex whitespace-nowrap relative z-10 w-full transform -rotate-1 origin-left md:-mt-8">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        className="flex gap-16 items-center text-lg font-bold uppercase tracking-widest px-8"
      >
        <span>🌟 50K+ Happy Customers</span>
        <span>🔥 Delivered In Minutes</span>
        <span>🍔 Fan Favorite Combos</span>
        <span>🏆 4.8★ Local Rating</span>
        <span>🔄 Repeat Customer Favorite</span>
        <span>🌟 50K+ Happy Customers</span>
        <span>🔥 Delivered In Minutes</span>
        <span>🍔 Fan Favorite Combos</span>
        <span>🏆 4.8★ Local Rating</span>
        <span>🔄 Repeat Customer Favorite</span>
      </motion.div>
    </div>
  );
}

function BestSellersSection() {
  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Top Rated <span className="text-brand-orange">Eats</span></h2>
            <p className="text-neutral-400 text-lg">The meals our city can't stop ordering.</p>
          </div>
          <Link to="/menu" className="hidden md:flex items-center gap-2 text-brand-orange font-semibold hover:text-brand-orange-light transition-colors group">
            See full menu <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEST_SELLERS.map((item) => (
            <div key={item.id} className="group flex flex-col bg-brand-dark rounded-3xl overflow-hidden border border-white/5 hover:border-brand-orange/30 transition-colors">
              <div className="relative h-48 overflow-hidden bg-brand-black">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="bg-brand-black/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-semibold text-lg leading-tight">{item.name}</h3>
                  </div>
                  <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{item.description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-bold text-xl">${item.price}</span>
                  <button className="bg-white/10 hover:bg-brand-orange text-white hover:text-brand-black w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const reasons = [
    { icon: HandPlatter, title: "Fresh ingredients daily", desc: "Sourced locally, prepped just before cooking." },
    { icon: Clock, title: "Fast reliable delivery", desc: "Our drivers are direct to you, zero detours." },
    { icon: Flame, title: "Big flavor portions", desc: "Satisfying meals that actually fill you up." },
    { icon: TrendingUp, title: "Easy reordering", desc: "One-tap reorder your favorites in the app." },
  ];

  return (
    <section className="py-24 bg-brand-dark border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-orange/5 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">Why Foodhunt <span className="text-brand-gold">Wins</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 rounded-3xl bg-brand-black/50 border border-white/5">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 flex items-center justify-center mb-6 text-brand-orange">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{reason.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CombosSection() {
  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Combo <span className="text-brand-orange">Deals</span></h2>
            <p className="text-neutral-400 text-lg">Bundle up and save big on full meals.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMBOS.map((combo, i) => (
            <div key={i} className="bg-gradient-to-br from-brand-dark to-brand-black border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-brand-orange/50 transition-colors cursor-pointer group">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-display font-bold text-2xl">{combo.name}</h3>
                  <span className="bg-brand-orange text-brand-black text-[10px] uppercase font-black px-2 py-1 rounded">Save {combo.save}</span>
                </div>
                <p className="text-neutral-400 mb-4">{combo.desc}</p>
                <div className="font-display font-bold text-3xl">${combo.price}</div>
              </div>
              <div className="w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-white/10 group-hover:bg-brand-orange text-white group-hover:text-brand-black font-semibold py-3 px-6 rounded-xl transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { num: "01", title: "Choose your meal", desc: "Select from our premium delivery-first menu." },
    { num: "02", title: "We cook it fresh", desc: "Every order is made exactly when you order it." },
    { num: "03", title: "Delivered to your door", desc: "Hot, fast, and ready to devour." },
  ];

  return (
    <section className="py-24 bg-brand-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">How It <span className="text-brand-orange">Works</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-brand-orange/0 via-brand-orange/50 to-brand-orange/0 z-0"></div>
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center relative z-10">
              <div className="w-24 h-24 rounded-full bg-brand-black border border-brand-orange/30 shadow-lg shadow-brand-orange/5 flex items-center justify-center font-display font-black text-4xl text-brand-orange mb-6">
                {step.num}
              </div>
              <h3 className="font-display font-semibold text-2xl mb-3">{step.title}</h3>
              <p className="text-neutral-400 max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppPromoSection() {
  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-orange rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-black/10 rounded-full blur-3xl"></div>
          
          <div className="flex-1 relative z-10 text-brand-black">
            <h2 className="text-4xl md:text-6xl font-display font-black mb-6 leading-tight">Drop the Wait. <br/>Get the App.</h2>
            <ul className="space-y-4 mb-8 font-semibold text-lg">
              <li className="flex items-center gap-3"><ChevronRight className="w-5 h-5 bg-black/10 rounded-full p-0.5" /> Faster 2-tap checkout</li>
              <li className="flex items-center gap-3"><ChevronRight className="w-5 h-5 bg-black/10 rounded-full p-0.5" /> Live GPS order tracking</li>
              <li className="flex items-center gap-3"><ChevronRight className="w-5 h-5 bg-black/10 rounded-full p-0.5" /> App-exclusive secret menu</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-black text-white hover:bg-neutral-800 flex items-center justify-center gap-3 py-3 px-6 rounded-xl transition-colors">
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] text-neutral-400">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </button>
              <button className="bg-brand-black text-white hover:bg-neutral-800 flex items-center justify-center gap-3 py-3 px-6 rounded-xl transition-colors">
                <Play className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] text-neutral-400">GET IT ON</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="flex-1 w-full flex justify-center relative z-10">
            {/* Phone mockup placeholder */}
            <div className="w-64 md:w-80 h-[500px] bg-brand-black rounded-[40px] border-[8px] border-brand-dark shadow-2xl relative overflow-hidden flex flex-col">
              <div className="w-32 h-6 bg-brand-dark absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20"></div>
              <div className="flex-1 bg-brand-dark p-6 overflow-hidden relative">
                 <div className="w-full h-40 bg-brand-black rounded-xl mb-4 image-placeholder bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop)'}}></div>
                 <div className="w-3/4 h-6 bg-brand-orange/20 rounded mb-2"></div>
                 <div className="w-1/2 h-4 bg-white/10 rounded mb-6"></div>
                 <div className="space-y-3">
                   <div className="w-full h-16 bg-white/5 rounded-xl"></div>
                   <div className="w-full h-16 bg-white/5 rounded-xl"></div>
                 </div>
                 <div className="absolute bottom-4 left-4 right-4 h-12 bg-brand-orange rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="py-24 bg-brand-dark border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">Frequently Asked <span className="text-brand-orange">Questions</span></h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <details key={i} className="group bg-brand-black border border-white/10 rounded-2xl p-6 open:bg-white/5 transition-colors cursor-pointer">
              <summary className="flex justify-between items-center font-display font-semibold text-lg list-none [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
              </summary>
              <p className="mt-4 text-neutral-400 text-lg leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalSections() {
  return (
    <>
      {/* Testimonials */}
      <section className="py-24 bg-brand-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">The Web Is <span className="text-brand-orange">Talking</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-brand-black p-8 rounded-3xl border border-white/5">
                <div className="flex text-brand-gold mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-lg mb-8 italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full bg-white/10" />
                  <span className="font-semibold">{t.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards & Catering Split */}
      <section className="py-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-[#1a1a1a] to-brand-black p-10 rounded-3xl border border-brand-orange/20 flex flex-col items-start justify-between h-full">
              <Gift className="w-12 h-12 text-brand-orange mb-6" />
              <h3 className="text-3xl font-display font-bold mb-4">Foodhunt Rewards</h3>
              <p className="text-neutral-400 mb-8 text-lg">Earn points every order. Unlock free meals, birthday surprises, and secret menu items.</p>
              <button className="mt-auto bg-brand-orange text-brand-black font-bold py-3 px-8 rounded-xl hover:bg-brand-orange-light transition-colors">Join Free</button>
            </div>
            
            <div className="bg-gradient-to-br from-[#1a1a1a] to-brand-black p-10 rounded-3xl border border-white/10 flex flex-col items-start justify-between h-full">
              <HandPlatter className="w-12 h-12 text-white mb-6" />
              <h3 className="text-3xl font-display font-bold mb-4">Office & Catering</h3>
              <p className="text-neutral-400 mb-8 text-lg">Feeding the team? We offer party trays, individually boxed meals, and group deals.</p>
              <button className="mt-auto bg-white/10 text-white font-bold py-3 px-8 rounded-xl hover:bg-white/20 transition-colors">Request Quote</button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-brand-black relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black mb-4">Get Hungry? Get <span className="text-brand-orange">Deals.</span></h2>
          <p className="text-xl text-neutral-400 mb-10">Sign up and get 15% off your first delivery order.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-brand-dark border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-orange transition-colors"
            />
            <button type="submit" className="bg-brand-orange text-brand-black font-bold py-4 px-8 rounded-xl hover:bg-brand-orange-light transition-colors">
              Claim 15% Off
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function VideoSection() {
  return (
    <section className="relative h-[60vh] bg-brand-black overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-40 mix-blend-screen scale-105"
          poster="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=2000"
        >
          {/* Using a placeholder since we don't have a video file */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black"></div>
      </div>
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-wider">
          Zero Compromise.
        </h2>
        <p className="text-xl text-neutral-300 font-medium">
          Watching the clock? So are we. From the grill to your doorstep while it's still sizzling.
        </p>
      </div>
    </section>
  );
}

function LimitedTimeOfferSection() {
  return (
    <section className="py-8 bg-brand-orange text-brand-black w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-black text-brand-orange rounded-full flex items-center justify-center font-bold text-xl animate-pulse">
            ⏱
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl uppercase">Midnight Combo Special</h3>
            <p className="font-medium">Buy any Combo, get 1 FREE Dessert Shake. Ends at 3AM.</p>
          </div>
        </div>
        <button className="whitespace-nowrap bg-brand-black text-white px-8 py-3 rounded-xl font-bold hover:bg-neutral-800 transition-colors">
          Claim Offer
        </button>
      </div>
    </section>
  );
}

function DeliveryZonesSection() {
  return (
    <section className="py-24 bg-brand-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold">We Deliver <span className="text-brand-orange">Near You.</span></h2>
            <p className="text-xl text-neutral-400 max-w-md mb-8">
              Operating 15+ cloud kitchens across the city to ensure your food arrives in under 30 minutes.
            </p>
            <div className="flex w-full max-w-md bg-brand-black border border-white/10 rounded-2xl p-2 focus-within:border-brand-orange transition-colors">
              <input type="text" placeholder="Enter your postcode or zip" className="flex-1 bg-transparent px-4 py-2 focus:outline-none" />
              <button className="bg-brand-orange text-brand-black p-3 rounded-xl hover:bg-brand-orange-light">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 w-full h-[400px] bg-brand-black rounded-3xl border border-white/10 relative overflow-hidden flex items-center justify-center">
            {/* Map placeholder */}
            <div className="absolute inset-0 opacity-20" style={{backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')", backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(100%) invert(100%)'}}></div>
            <div className="relative z-10 flex text-brand-orange">
              <MapPin className="w-12 h-12" />
              <div className="absolute top-0 right-0 w-4 h-4 bg-white rounded-full translate-x-1/2 -translate-y-1/2 border-4 border-brand-orange shadow-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="py-32 bg-brand-black border-t border-white/5 text-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.1),transparent_50%)]"></div>
      <div className="relative z-10">
        <h2 className="text-5xl md:text-7xl font-display font-black mb-8">Your Craving <br/>Already Decided.</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/order" className="bg-brand-orange text-brand-black hover:bg-brand-orange-light font-bold text-lg py-5 px-10 rounded-full flex items-center justify-center gap-2 transition-transform hover:scale-105">
            Order Now <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/menu" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold text-lg py-5 px-10 rounded-full transition-colors">
            View Menu
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <SocialProofStrip />
      <BestSellersSection />
      <WhyUsSection />
      <CombosSection />
      <HowItWorksSection />
      <VideoSection />
      <AppPromoSection />
      <LimitedTimeOfferSection />
      <DeliveryZonesSection />
      <FinalSections />
      <FAQSection />
      <FinalCTASection />
    </div>
  );
}
