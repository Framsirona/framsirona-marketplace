import { motion } from 'motion/react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { Shield, Zap, Smartphone, Globe, ArrowRight, PlayCircle, BarChart3, Palette, Video, Layout } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.filter(p => p.isBestseller);
  
  const categories = [
    { title: "Finance & Biz", icon: BarChart3, count: 12, color: "bg-blue-50 text-blue-600" },
    { title: "Website Templates", icon: Layout, count: 15, color: "bg-indigo-50 text-indigo-600" },
    { title: "Graphic Design", icon: Palette, count: 24, color: "bg-purple-50 text-purple-600" },
    { title: "Video Creator", icon: Video, count: 18, color: "bg-red-50 text-red-600" },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(59,130,246,0.1)_0%,transparent_100%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-bold mb-6 tracking-wide uppercase">
              #1 Africa's Digital Marketplace
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary mb-6 leading-tight max-w-4xl mx-auto">
              Elevate Your Build with <span className="text-accent underline decoration-4 underline-offset-8">Premium</span> Digital Assets
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              Unlock professional templates, business tools, and creative assets designed specifically for the African market and global scale.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/shop" className="btn-primary w-full sm:w-auto text-lg px-10 py-4">
                Shop Marketplace
              </Link>
              <a 
                href="https://forms.gle/your-seller-application-form" 
                target="_blank"
                className="btn-secondary w-full sm:w-auto text-lg px-10 py-4 flex items-center justify-center gap-2"
              >
                Sell With Us <span className="text-xs bg-accent px-2 py-0.5 rounded-full">Soon</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600" 
                className="w-full h-full object-cover"
                alt="Marketplace Dashboard"
              />
            </div>
            {/* Trust Badges */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl p-6 flex gap-8 items-center border border-slate-100 whitespace-nowrap overflow-x-auto max-w-[90vw]">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-secondary" />
                <span className="text-sm font-semibold">Secure Payment</span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-500" />
                <span className="text-sm font-semibold">Instant Delivery</span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-accent" />
                <span className="text-sm font-semibold">Mobile Money ready</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Browse by Category</h2>
            <p className="text-slate-500">Find exactly what you need to grow.</p>
          </div>
          <Link to="/shop" className="text-accent font-bold flex items-center gap-1 hover:gap-2 transition-all">
            See all categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Link key={i} to={`/shop?cat=${cat.title}`} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-accent/20 transition-all">
              <div className={`w-14 h-14 rounded-2xl ${cat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
              <p className="text-slate-400 text-sm">{cat.count}+ Products</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Featured Assets</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Selected professional tools that are currently trending in the market.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
              View All Products <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us / How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-8">Why Framsirona?</h2>
            <div className="space-y-8">
              {[
                { title: "Specially for Africa", desc: "Our tools are optimized for local workflows and common business challenges in TZ & Beyond.", icon: Globe },
                { title: "Mobile Money Payments", desc: "Pay securely using MPesa, TigoPesa, AirtelMoney or Visa/Mastercard.", icon: Smartphone },
                { title: "Lifetime Updates", desc: "Buy once, and receive all future updates for that version absolutely free.", icon: Zap },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-white shadow-md rounded-xl flex items-center justify-center text-accent">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden">
               <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 glass-card p-8 rounded-3xl max-w-xs">
              <p className="text-2xl font-bold text-primary mb-2">10,000+</p>
              <p className="text-slate-500 text-sm font-medium">Digital products delivered to satisfied customers across Africa.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Stay Ahead of the Market</h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10">Get notified about new releases, flash sales, and business growth tips.</p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-white/60 outline-none w-full focus:bg-white/20 transition-all"
            />
            <button className="bg-white text-accent px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition-colors whitespace-nowrap">
              Join Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
