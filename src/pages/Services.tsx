import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '@/src/constants';
import OfferBuilder from '../components/OfferBuilder';

const Services = () => {
  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-32">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Our Capabilities</h4>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-12">
              Strategic <i>solutions</i> for <br /> complex growth.
            </h1>
            <p className="text-xl md:text-2xl font-light text-ink/60 leading-relaxed">
              We don't offer a menu of services. We offer a system of growth. Each capability is engineered to solve a specific business bottleneck.
            </p>
          </div>

          <div className="space-y-32">
            {SERVICES.map((service, i) => (
              <div key={service.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-4">
                  <span className="text-[10px] font-mono text-ink/30 mb-4 block">0{i + 1}</span>
                  <h2 className="text-4xl font-serif italic mb-4">{service.title}</h2>
                  <div className="inline-block px-3 py-1 border border-ink/10 text-[10px] uppercase tracking-widest text-ink/40">
                    {service.category}
                  </div>
                </div>
                
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-ink/40">The Problem</h4>
                    <p className="text-sm leading-relaxed text-ink/70">{service.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-ink/40">The Solution</h4>
                    <p className="text-sm leading-relaxed text-ink/70">{service.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-ink/40">The Outcome</h4>
                    <p className="text-sm leading-relaxed font-medium">{service.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Builder Section */}
      <section className="py-32 px-6 md:px-12 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-4">Transparency</h4>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">Build your <i>offer</i>.</h2>
            <p className="text-ink/60 mt-6 max-w-xl mx-auto">
              Select the capabilities your business needs. We'll recommend a structure that maximizes your ROI.
            </p>
          </div>
          
          <OfferBuilder />
        </div>
      </section>
    </main>
  );
};

export default Services;
