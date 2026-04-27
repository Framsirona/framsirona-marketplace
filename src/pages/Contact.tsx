import { Mail, MessageCircle, MapPin, Send, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">How Can We <span className="text-accent underline decoration-4 underline-offset-8">Help?</span></h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Have a question about a product or need help with a purchase? Our support team is ready to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Contact info cards */}
        <div className="space-y-8">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-card p-8 rounded-3xl flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-[#25D366]/10 text-[#25D366] rounded-2xl flex items-center justify-center shrink-0">
              <MessageCircle className="w-8 h-8 fill-current" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">WhatsApp Support</h3>
              <p className="text-slate-500 mb-4">Fastest way to get help with payments.</p>
              <a href="https://wa.me/255XXXXXXXXX" target="_blank" className="text-accent font-bold hover:underline">Chat with us now →</a>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-card p-8 rounded-3xl flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
              <HelpCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Official Support Form</h3>
              <p className="text-slate-500 mb-4">Fill out our Google Form for organized support tracking.</p>
              <a href="https://forms.gle/your-contact-form-id" target="_blank" className="text-accent font-bold hover:underline">Open Support Form →</a>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-card p-8 rounded-3xl flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center shrink-0">
              <Mail className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Email Inquiry</h3>
              <p className="text-slate-500 mb-4">For partnerships and custom requests.</p>
              <a href="mailto:support@framsirona.com" className="text-accent font-bold hover:underline">support@framsirona.com →</a>
            </div>
          </motion.div>

          <div className="p-8">
            <h3 className="text-2xl font-display font-bold mb-8">Frequently Asked Questions</h3>
            <div className="space-y-6">
              {[
                { q: "How do I receive my product after payment?", a: "You'll be automatically redirected to a download page, and an email will be sent with your links." },
                { q: "Can I use these assets for client projects?", a: "Yes! Our standard license allows for both personal and commercial use (up to one end product)." },
                { q: "What tools do I need for the templates?", a: "Details vary by product. We use common tools like Canva, Microsoft Excel, and Adobe Creative Cloud." },
              ].map((faq, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <HelpCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2">{faq.q}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-slate-100">
          <h3 className="text-3xl font-display font-bold mb-8 text-center uppercase tracking-tight">Drop us a Line</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <input placeholder="Ex: John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer">
                <option>General Support</option>
                <option>Payment Issue</option>
                <option>Product Inquiry</option>
                <option>Become a Seller</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
              <textarea rows={5} placeholder="How can we help you today?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent transition-all" />
            </div>
            <button className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-3">
              Send Message
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
