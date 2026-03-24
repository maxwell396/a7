import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotForEveryone = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-ink text-paper overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-paper/40 mb-8">Qualification</h4>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter mb-12">
              We are <i>not</i> <br /> for everyone.
            </h2>
            <p className="text-xl font-light text-paper/60 leading-relaxed mb-12">
              We are a high-performance partner, not a vendor. We work best with ambitious brands that value strategy over shortcuts.
            </p>
            
            <Link 
              to="/contact"
              className="inline-flex items-center text-xl font-serif hover:italic group"
            >
              See if we're a fit <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 border border-paper/10 bg-paper/5"
            >
              <h3 className="text-xl font-serif mb-4 italic">Ideal Partners</h3>
              <ul className="space-y-4 text-sm text-paper/60 uppercase tracking-widest">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper rounded-full mr-3" /> Revenue between $2M - $50M</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper rounded-full mr-3" /> Long-term growth mindset</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper rounded-full mr-3" /> Willing to test and iterate</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper rounded-full mr-3" /> Clear product-market fit</li>
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 border border-paper/10"
            >
              <h3 className="text-xl font-serif mb-4 italic">Non-Ideal Partners</h3>
              <ul className="space-y-4 text-sm text-paper/40 uppercase tracking-widest">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper/20 rounded-full mr-3" /> Looking for "quick wins"</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper/20 rounded-full mr-3" /> Micro-management culture</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper/20 rounded-full mr-3" /> Underspending on media</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-paper/20 rounded-full mr-3" /> Unclear business goals</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotForEveryone;
