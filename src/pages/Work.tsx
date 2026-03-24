import React from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES } from '@/src/constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Work = () => {
  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-32">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Selected Work</h4>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-12">
              Strategic <i>impact</i> <br /> across industries.
            </h1>
            <p className="text-xl md:text-2xl font-light text-ink/60 leading-relaxed">
              We don't just build websites or run ads. We engineer growth engines. Explore how we've helped brands scale through intelligent strategy and precise execution.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-32">
            {CASE_STUDIES.map((study, i) => (
              <motion.div 
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center group"
              >
                <div className={`lg:col-span-7 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] bg-ink/5 overflow-hidden relative">
                    <img 
                      src={study.image} 
                      alt={study.title} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                
                <div className={`lg:col-span-5 ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="inline-block px-3 py-1 border border-ink/10 text-[10px] uppercase tracking-widest text-ink/40 mb-6">
                    {study.category}
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-ink/40 mb-2">{study.client}</p>
                  <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight group-hover:italic transition-all">
                    {study.title}
                  </h2>
                  <p className="text-ink/60 font-light leading-relaxed mb-12">
                    {study.problem}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-8 mb-12">
                    {study.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label}>
                        <p className="text-[10px] uppercase tracking-widest text-ink/40 mb-1">{metric.label}</p>
                        <p className="text-3xl font-serif tracking-tighter">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                  
                  <Link 
                    to={`/work/${study.id}`}
                    className="inline-flex items-center text-sm uppercase tracking-widest font-bold hover-underline"
                  >
                    View Case Study <ArrowRight className="ml-3" size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Work;
