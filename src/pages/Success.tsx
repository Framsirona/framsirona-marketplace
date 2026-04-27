import { useSearchParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { motion } from 'motion/react';
import { CheckCircle2, Download, MessageSquare, ArrowRight, Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Success() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const product = products.find(p => p.id === productId) || products[0];

  const upsellProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card p-12 rounded-[3rem] mb-20 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-secondary" />
        
        <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12 text-secondary" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Payment Successful!</h1>
        <p className="text-xl text-slate-500 mb-10 max-w-lg mx-auto">
          Thank you for choosing Framsirona. Your digital assets are ready for download below.
        </p>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col md:flex-row items-center gap-6 mb-10">
          <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
            <img src={product.image} className="w-full h-full object-cover" alt={product.title} />
          </div>
          <div className="text-left flex-grow">
            <h3 className="text-xl font-bold text-primary mb-1">{product.title}</h3>
            <p className="text-slate-500 text-sm">Product ID: {product.id}</p>
          </div>
          <a 
            href={product.downloadLink} 
            className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Download className="w-5 h-5" />
            Download from Drive
          </a>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contact" className="text-slate-500 font-semibold flex items-center justify-center gap-2 hover:text-primary transition-colors">
            <MessageSquare className="w-5 h-5" />
            Contact Support
          </Link>
          <div className="hidden sm:block w-px h-6 bg-slate-200 mt-1" />
          <p className="text-slate-400 font-medium flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            Check your email for receipts
          </p>
        </div>
      </motion.div>

      <section>
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-display font-bold">Recommended for You</h2>
          <Link to="/shop" className="text-accent font-bold flex items-center gap-2">
            Visit Shop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upsellProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
