import React from 'react';
import { motion } from 'motion/react';

const Manifesto = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-ink text-paper">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-paper/40 mb-8">Our Manifesto</h4>
          </div>
          <div className="lg:col-span-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif leading-[1.1] tracking-tight mb-12"
            >
              Most agencies sell <i>deliverables</i>. <br />
              We sell <b>outcomes</b>.
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-paper/70 font-light leading-relaxed text-lg">
              <p>
                The digital landscape is cluttered with "best practices" that lead to average results. We believe that to win, you must be willing to break the mold. Our approach is rooted in deep strategy, not just tactical execution.
              </p>
              <p>
                We don't chase vanity metrics. We chase profit. Every pixel we place and every dollar we spend is calculated to move the needle for your business. If you're looking for a "full-service" agency that says yes to everything, we're not for you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
