import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full"
    >
      <Link to={`/product/${product.id}`} className="block overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isBestseller && (
          <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
            <Star className="w-3 h-3 fill-current" />
            Bestseller
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {product.category}
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
        </div>
        
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block uppercase tracking-wider">Starting at</span>
            <span className="text-xl font-bold text-primary">{product.price.toLocaleString()} {product.currency}</span>
          </div>
          <Link 
            to={`/product/${product.id}`}
            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
