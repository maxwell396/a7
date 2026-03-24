import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 px-6 md:px-12 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid grid-cols-12 pointer-events-none opacity-[0.03]">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-ink h-full" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-[12vw] lg:text-[10vw] leading-[0.85] font-serif tracking-tighter mb-8">
                Less <i>noise</i>.<br />
                Better <b>strategy</b>.
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="text-xl md:text-2xl font-light leading-relaxed text-ink/70 mb-12">
                We don't do generic growth. We build high-performance digital systems for brands that refuse to blend in.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link 
                  to="/contact"
                  className="bg-ink text-paper px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-ink/90 transition-all flex items-center justify-center group"
                >
                  Book a Strategy Call <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/audit"
                  className="border border-ink/20 px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-ink/5 transition-all flex items-center justify-center"
                >
                  Run the Audit
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-3 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="aspect-[3/4] bg-ink/5 border border-ink/10 relative group overflow-hidden"
            >
              <img 
                src="https://picsum.photos/seed/stratos/600/800" 
                alt="Stratos Agency" 
                className="object-cover w-full h-full grayscale opacity-80 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-paper mb-2">Featured Project</p>
                <h3 className="text-paper font-serif text-lg italic">Aethelgard Luxury</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-ink/40 vertical-text">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-ink/40 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
