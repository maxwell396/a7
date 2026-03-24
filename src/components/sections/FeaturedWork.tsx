import React from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES } from '@/src/constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedWork = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-paper">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-4">Selected Work</h4>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">
              Strategic <i>results</i> for <br /> global brands.
            </h2>
          </div>
          <Link to="/work" className="text-sm uppercase tracking-widest font-medium hover-underline">
            View all projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {CASE_STUDIES.map((study, i) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <Link to={`/work/${study.id}`}>
                <div className="aspect-[16/10] bg-ink/5 mb-8 overflow-hidden relative">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 bg-paper/90 backdrop-blur px-4 py-2 text-[10px] uppercase tracking-widest">
                    {study.category}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-ink/40 mb-2">{study.client}</p>
                    <h3 className="text-3xl font-serif group-hover:italic transition-all">{study.title}</h3>
                  </div>
                  <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight size={24} />
                  </div>
                </div>
                <div className="mt-6 flex space-x-8 border-t border-ink/5 pt-6">
                  {study.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <p className="text-[10px] uppercase tracking-widest text-ink/40 mb-1">{metric.label}</p>
                      <p className="text-xl font-serif">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
