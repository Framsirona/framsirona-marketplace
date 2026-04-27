import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-primary">
              FRAMSIRONA<span className="text-accent underline decoration-2 underline-offset-4">MARKET</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-600 hover:text-accent font-medium transition-colors">Home</Link>
            <Link to="/shop" className="text-slate-600 hover:text-accent font-medium transition-colors">Shop</Link>
            <Link to="/about" className="text-slate-600 hover:text-accent font-medium transition-colors">About</Link>
            <Link to="/contact" className="text-slate-600 hover:text-accent font-medium transition-colors">Contact</Link>
            <button className="p-2 text-slate-600 hover:text-accent transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/shop" className="btn-primary flex items-center gap-2 py-2">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-primary">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-900">Home</Link>
              <Link to="/shop" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-900">Shop</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-900">About</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-900">Contact</Link>
              <div className="pt-4 border-t border-slate-100">
                <Link to="/shop" onClick={() => setIsOpen(false)} className="btn-primary block text-center">
                  Shop Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
