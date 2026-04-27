import { Link } from 'react-router-dom';
import { ShoppingBag, Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight uppercase">Framsirona</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Africa's premier digital marketplace. We empower creators and businesses with high-quality digital assets to scale faster.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-accent transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-accent transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-accent transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Explore</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/shop" className="hover:text-accent transition-colors">Browse Shop</Link></li>
              <li><Link to="/shop?cat=Finance" className="hover:text-accent transition-colors">Finance Tools</Link></li>
              <li><Link to="/shop?cat=Graphic Design" className="hover:text-accent transition-colors">Design Templates</Link></li>
              <li><Link to="/shop?cat=Educational" className="hover:text-accent transition-colors">Courses & Ebooks</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Support</Link></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Get the latest products and tips delivered to your inbox.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-accent outline-none"
              />
              <button className="bg-accent p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Framsirona Marketplace. Built by Framsirona Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
