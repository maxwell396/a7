import React from 'react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-end mb-32">
            <div className="lg:col-span-8">
              <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">About Us</h4>
              <h1 className="text-6xl md:text-9xl font-serif tracking-tighter leading-[0.85] mb-12">
                We don't do <br /> <i>generic</i> growth.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xl font-light text-ink/60 leading-relaxed italic">
                "Stratos was founded on a simple premise: most digital marketing is noise. We exist to provide the signal."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32">
            <div className="lg:col-span-6">
              <div className="aspect-[4/5] bg-ink/5 overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/founder/800/1000" 
                  alt="Founder" 
                  className="w-full h-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="text-4xl font-serif mb-8 tracking-tight">Our Philosophy</h2>
              <div className="space-y-8 text-lg font-light text-ink/70 leading-relaxed">
                <p>
                  We believe that marketing is a science of intent and a craft of brand. One without the other is a waste of capital.
                </p>
                <p>
                  Our team is composed of senior strategists, data scientists, and creative engineers. We don't have junior account managers because we don't believe in layers. We believe in direct, high-impact collaboration.
                </p>
                <p>
                  We are opinionated about growth. We refuse to run campaigns that we don't believe in. We refuse to chase vanity metrics. We refuse to be just another vendor.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-24 border-t border-ink/10">
            <div>
              <h3 className="text-xl font-serif mb-4 italic">What we believe</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Strategy is the only sustainable competitive advantage in a digital world.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-4 italic">What we refuse</h3>
              <p className="text-sm text-ink/60 leading-relaxed">We refuse to sacrifice long-term brand equity for short-term tactical wins.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-4 italic">What we deliver</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Predictable, scalable revenue engines for ambitious global brands.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
