import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

const OfferBuilder = () => {
  const services = [
    { id: 'ads', name: 'Paid Media', price: 2500, desc: 'Meta, Google, & LinkedIn Ads management.' },
    { id: 'cro', name: 'CRO', price: 1500, desc: 'Conversion rate optimization & A/B testing.' },
    { id: 'content', name: 'Content Systems', price: 2000, desc: 'Scalable content production & distribution.' },
    { id: 'email', name: 'Email/CRM', price: 1200, desc: 'Advanced automation & retention flows.' },
    { id: 'strategy', name: 'Growth Strategy', price: 3000, desc: 'Full-funnel roadmap & market analysis.' },
  ];

  const [selected, setSelected] = useState<string[]>(['strategy']);

  const toggleService = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(s => s !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const totalPrice = selected.reduce((acc, id) => {
    const service = services.find(s => s.id === id);
    return acc + (service?.price || 0);
  }, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-7 space-y-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => toggleService(service.id)}
            className={`w-full text-left p-8 border transition-all duration-300 flex justify-between items-center group ${
              selected.includes(service.id) 
                ? 'border-ink bg-ink text-paper' 
                : 'border-ink/10 bg-paper hover:border-ink/30'
            }`}
          >
            <div>
              <h4 className="text-xl font-serif mb-1 group-hover:italic transition-all">{service.name}</h4>
              <p className={`text-xs uppercase tracking-widest ${selected.includes(service.id) ? 'text-paper/60' : 'text-ink/40'}`}>
                {service.desc}
              </p>
            </div>
            <div className={`w-6 h-6 border flex items-center justify-center transition-colors ${
              selected.includes(service.id) ? 'border-paper bg-paper text-ink' : 'border-ink/20'
            }`}>
              {selected.includes(service.id) && <Check size={14} />}
            </div>
          </button>
        ))}
      </div>

      <div className="lg:col-span-5 sticky top-32">
        <div className="p-12 border border-ink bg-ink text-paper">
          <h4 className="text-[10px] uppercase tracking-[0.5em] text-paper/40 mb-8">Your Package</h4>
          <div className="space-y-6 mb-12">
            {selected.length > 0 ? (
              selected.map(id => {
                const s = services.find(service => service.id === id);
                return (
                  <div key={id} className="flex justify-between items-end border-b border-paper/10 pb-4">
                    <span className="font-serif text-lg italic">{s?.name}</span>
                    <span className="text-xs tracking-widest text-paper/60">From ${s?.price}/mo</span>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-paper/40 italic">Select services to build your offer.</p>
            )}
          </div>
          
          <div className="flex justify-between items-end mb-12">
            <span className="text-[10px] uppercase tracking-[0.5em] text-paper/40">Estimated Monthly</span>
            <span className="text-4xl font-serif tracking-tighter">${totalPrice.toLocaleString()}</span>
          </div>

          <button className="w-full bg-paper text-ink py-6 text-sm uppercase tracking-widest font-bold hover:bg-paper/90 transition-all flex items-center justify-center group">
            Request Custom Quote <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-[10px] text-center mt-6 text-paper/40 uppercase tracking-widest">
            *Pricing varies based on ad spend and complexity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OfferBuilder;
