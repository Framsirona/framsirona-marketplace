import { motion } from 'motion/react';
import { Target, Users, BookOpen, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="py-20 space-y-32">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-primary mb-8 leading-tight">
            Empowering the <span className="text-accent">African</span> Creator Economy
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed mb-10">
            Framsirona Marketplace was born out of a simple need: to provide African businesses and creators with world-class digital tools that are affordable and accessible.
          </p>
        </div>
        <div className="aspect-video max-w-5xl mx-auto rounded-[3rem] overflow-hidden shadow-2xl relative">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-900 py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { title: "Accessibility", desc: "Digital assets shouldn't cost a fortune. We keep prices fair for everyone.", icon: Globe },
            { title: "Quality First", desc: "Every template is vetted by our design team for production readiness.", icon: Target },
            { title: "Community", desc: "We support locally grown businesses through specialized toolkits.", icon: Users },
            { title: "Education", desc: "We don't just sell tools; we teach you how to use them effectively.", icon: BookOpen },
          ].map((v, i) => (
            <div key={i} className="text-center space-y-6">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto text-accent">
                <v.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold">{v.title}</h3>
              <p className="text-slate-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2 space-y-8">
          <h2 className="text-4xl font-display font-bold leading-tight">Our Mission is to <span className="text-accent">Bridge</span> the Gap</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            In today's fast-paced digital world, speed is the ultimate competitive advantage. Established in Tanzania, Framsirona serves thousands of customers who need professional results without the high cost of custom agency work.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            From financial spreadsheets that automate your business to graphic packs that level up your brand—we are here to be the engine behind your success.
          </p>
          <div className="pt-6 border-t border-slate-100 flex gap-12">
            <div>
              <p className="text-4xl font-bold text-accent mb-1">5k+</p>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Happy Buyers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent mb-1">200+</p>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Premium Assets</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" className="rounded-3xl shadow-xl mt-12" />
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600" className="rounded-3xl shadow-xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
