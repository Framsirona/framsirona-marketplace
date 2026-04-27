import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { ShoppingCart, MessageCircle, CheckCircle, Download, ShieldCheck, Zap, ArrowLeft, Star } from 'lucide-react';
import { motion } from 'motion/react';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleWhatsAppInquiry = () => {
    const msg = encodeURIComponent(`Hi, I'm interested in "${product.title}" (${product.price} TZS). Can I get more details?`);
    window.open(`https://wa.me/255XXXXXXXXX?text=${msg}`, '_blank');
  };

  return (
    <div className="pb-24">
      {/* Navigation Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/shop" className="flex items-center gap-2 text-slate-500 hover:text-accent font-medium transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to marketplace
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 relative group">
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {product.isBestseller && (
              <div className="absolute top-6 left-6 bg-orange-500 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg">
                <Star className="w-5 h-5 fill-current" />
                Bestseller Product
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1,2,3].map(i => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-slate-100 hover:ring-2 hover:ring-accent cursor-pointer transition-all">
                 <img src={product.image} className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-slate-500 text-sm font-medium">(4.9/5 Rating from 120+ buyers)</span>
            </div>
            <p className="text-xl text-slate-500 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl mb-10">
            <div className="flex items-end gap-3 mb-8">
              <span className="text-4xl font-display font-bold text-primary">{product.price.toLocaleString()} {product.currency}</span>
              <span className="text-slate-400 line-through mb-1">{(product.price * 1.5).toLocaleString()} TZS</span>
              <span className="bg-secondary/10 text-secondary text-xs font-bold px-2 py-1 rounded-md mb-2">Save 33%</span>
            </div>

            <div className="space-y-4 mb-8">
              <a 
                href={product.paymentLink}
                className="btn-primary w-full flex items-center justify-center gap-3 text-lg py-5"
              >
                <ShoppingCart className="w-6 h-6" />
                Buy with Snippe
              </a>
              <button 
                onClick={handleWhatsAppInquiry}
                className="btn-secondary w-full flex items-center justify-center gap-3 text-lg py-5 border-2 border-slate-200"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp Inquiry
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-primary font-medium text-sm">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                Safe Payment
              </div>
              <div className="flex items-center gap-2 text-primary font-medium text-sm">
                <Zap className="w-5 h-5 text-orange-500" />
                Instant Delivery
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                Top Features
              </h3>
              <ul className="space-y-3">
                {product.features.map((f, i) => (
                  <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Download className="w-5 h-5 text-secondary" />
                What's Included
              </h3>
              <ul className="space-y-3">
                {product.includes.map((item, i) => (
                  <li key={i} className="text-slate-600 text-sm border-b border-slate-100 pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Related Products</h2>
              <p className="text-slate-500">More assets you might finding interesting.</p>
            </div>
            <Link to="/shop" className="text-accent font-bold hover:underline">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
